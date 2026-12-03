"""Thin authenticated API for temporary long-period and consolidated analyses."""
import zipfile
from openpyxl.utils.exceptions import InvalidFileException
from typing import List, Optional, Dict, Any
from fastapi import APIRouter, Depends, File, HTTPException, UploadFile
from fastapi.responses import StreamingResponse
from pydantic import BaseModel, Field
from starlette.concurrency import run_in_threadpool
from crew_legacy.admin_logic.auth_utils import get_authenticated_user
from services import frequency_analysis_sessions as sessions

router=APIRouter(prefix='/analysis',tags=['Frequency analysis sessions'])


class Slot(BaseModel):
    start:str
    end:str


class RunPayload(BaseModel):
    session_token:str
    start_date:str
    end_date:str
    slots:List[Slot]
    event_type:str='low'


class Period(BaseModel):
    id:str
    start_time:str
    end_time:str


class CheckPeriodsPayload(BaseModel):
    periods:List[Period]


@router.post('/check-periods')
async def check_periods(payload:CheckPeriodsPayload,user=Depends(get_authenticated_user)):
    from services.db_handler import MongoService
    from services.frequency_event_reporting import check_frequency_periods
    return await checked(check_frequency_periods,MongoService(),[data(period) for period in payload.periods])


class Source(BaseModel):
    session_token:Optional[str]=None
    event_id:Optional[str]=None
    start_time:Optional[str]=None
    end_time:Optional[str]=None
    name:Optional[str]=None


class ConsolidatePayload(BaseModel):
    sources:List[Source]
    event_type:str='low'


class FetchSourcesPayload(BaseModel):
    start_date:str
    end_date:str
    sources:List[str]
    session_token:Optional[str]=None


class PreparedPeriod(Period):
    event_type:str='low'
    session_token:Optional[str]=None
    event_id:Optional[str]=None


class SavePeriodsPayload(BaseModel):
    periods:List[PreparedPeriod]


@router.post('/save-periods')
async def save_periods(payload:SavePeriodsPayload,user=Depends(get_authenticated_user)):
    from services.frequency_event_preparation import save_periods as persist
    return await checked(persist,[data(p) for p in payload.periods],user)


@router.post('/fetch-sources')
async def fetch_sources(payload:FetchSourcesPayload,user=Depends(get_authenticated_user)):
    from services.frequency_auto_sources import fetch_sources
    return await checked(fetch_sources,payload,user)


class ReportText(BaseModel):
    executive_summary:str=Field(default='',max_length=6000)
    general_notes:str=Field(default='',max_length=6000)
    state_observations:str=Field(default='',max_length=6000)
    generator_observations:str=Field(default='',max_length=6000)
    chronology_notes:str=Field(default='',max_length=6000)
    adms_ufr_remarks:str=Field(default='',max_length=6000)


class ResultPayload(BaseModel):
    session_token:str
    result_token:str
    group:str='State'
    offset:int=0
    limit:int=50
    entity_id:Optional[str]=None
    format:str='xlsx'
    include_chronology:bool=True
    include_entity_performance:bool=True
    performance_groups:List[str]=Field(default_factory=lambda:['State','ISGS','IPP'])
    period_view:str=''
    entity_offset:int=0
    entity_limit:int=10
    layout:str='legacy'
    reporting_month:Optional[str]=Field(default=None,pattern=r'^\d{4}-(0[1-9]|1[0-2])$')
    report_text:ReportText=Field(default_factory=ReportText)


def data(model):
    return model.model_dump() if hasattr(model,'model_dump') else model.dict()


def _window_bounds(w):
    if isinstance(w, (list, tuple)): return w[0], w[1]
    if isinstance(w, dict): return w.get('start_time') or w.get('start'), w.get('end_time') or w.get('end')
    return getattr(w, 'start_time', getattr(w, 'start', '')), getattr(w, 'end_time', getattr(w, 'end', ''))


async def checked(function,*args,**kwargs):
    try:return await run_in_threadpool(function,*args,**kwargs)
    except HTTPException:raise
    except (ValueError,KeyError,TypeError,zipfile.BadZipFile,InvalidFileException) as exc:raise HTTPException(400,str(exc)) from exc
    except Exception as exc:
        import traceback
        traceback.print_exc()
        raise HTTPException(500,f"Frequency analysis operation failed: {exc}") from exc


@router.post('/upload')
async def upload(file:UploadFile=File(...),user=Depends(get_authenticated_user)):
    contents=bytearray()
    try:
        while chunk:=await file.read(1024*1024):
            contents.extend(chunk)
            if len(contents)>sessions.MAX_UPLOAD:raise HTTPException(413,'Maximum upload size is 128 MB.')
        return await checked(sessions.upload_session,bytes(contents),file.filename or 'input.xlsx',user)
    finally:await file.close()


class TempPayload(BaseModel):
    file_id:str


@router.post('/from-temp')
async def from_temp(payload:TempPayload,user=Depends(get_authenticated_user)):
    return await checked(sessions.session_from_temp,payload.file_id,user)


@router.delete('/session/{token}')
async def release(token:str,user=Depends(get_authenticated_user)):
    return await checked(sessions.release_session,token,user)


@router.get('/od-frequency/{token}')
async def get_od_frequency(token: str, user=Depends(get_authenticated_user)):
    def fetch():
        res = sessions.get_od_frequency(token, user, dpi=300)
        if not res:
            raise HTTPException(404, "State Overdrawal vs Frequency plots are not available for this session.")
        return {
            'success': True,
            'period': res.get('period'),
            'plots_base64': res.get('plots_base64', {}),
            'state_stats': res.get('state_stats', {}),
            'statistics_rows': res.get('statistics_rows', []),
            'states': list(res.get('plots_base64', {}).keys())
        }
    return await checked(fetch)


@router.get('/od-frequency-download/{token}/statistics')
async def download_od_statistics(token: str, user=Depends(get_authenticated_user)):
    import io
    def fetch():
        res = sessions.get_od_frequency(token, user, dpi=400)
        if not res or not res.get('statistics_bytes'):
            raise HTTPException(404, "OD Frequency statistics are not available.")
        return StreamingResponse(
            io.BytesIO(res['statistics_bytes']),
            media_type="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
            headers={"Content-Disposition": 'attachment; filename="OD_Frequency_Statistics.xlsx"'}
        )
    return await checked(fetch)


@router.get('/od-frequency-download/{token}/plot/{state}')
async def download_od_plot(token: str, state: str, user=Depends(get_authenticated_user)):
    import io
    from services.od_frequency_report import _safe_name
    def fetch():
        res = sessions.get_od_frequency(token, user, dpi=400)
        if not res or not res.get('plots_bytes') or state not in res['plots_bytes']:
            raise HTTPException(404, f"OD Frequency plot for {state} is not available.")
        raw = res['plots_bytes'][state]
        return StreamingResponse(
            io.BytesIO(raw),
            media_type="image/png",
            headers={"Content-Disposition": f'attachment; filename="{_safe_name(state)}_OD_Frequency.png"'}
        )
    return await checked(fetch)


@router.get('/od-frequency-download/{token}/zip')
async def download_od_zip(token: str, user=Depends(get_authenticated_user)):
    import io
    def fetch():
        res = sessions.get_od_frequency(token, user, dpi=400)
        if not res or not res.get('zip_bytes'):
            raise HTTPException(404, "OD Frequency ZIP package is not available.")
        return StreamingResponse(
            io.BytesIO(res['zip_bytes']),
            media_type="application/zip",
            headers={"Content-Disposition": 'attachment; filename="OD_Frequency_Plots.zip"'}
        )
    return await checked(fetch)


@router.get('/state-heatmaps/{token}')
async def get_state_heatmaps(token: str, user=Depends(get_authenticated_user)):
    def fetch():
        res = sessions.get_state_heatmaps(token, user, dpi=250)
        if not res:
            return {
                'success': True,
                'period': 'Selected Period',
                'states': [],
                'plots_base64': {},
                'state_stats': {},
                'interactive_data': {},
            }
        return {
            'success': True,
            'period': res.get('period') or 'Selected Period',
            'states': res.get('states', []),
            'plots_base64': res.get('plots_base64', {}),
            'state_stats': res.get('state_stats', {}),
            'interactive_data': res.get('interactive_data', {}),
        }
    return await checked(fetch)


@router.get('/state-heatmaps-download/{token}/plot/{state}')
async def download_state_heatmap_plot(token: str, state: str, user=Depends(get_authenticated_user)):
    import io
    from services.state_heatmap_service import _safe_name
    def fetch():
        res = sessions.get_state_heatmaps(token, user, dpi=300)
        if not res or not res.get('plots_bytes') or state not in res['plots_bytes']:
            raise HTTPException(404, f"State heatmap for {state} is not available.")
        raw = res['plots_bytes'][state]
        period = _safe_name(res.get('period') or 'month')
        return StreamingResponse(
            io.BytesIO(raw),
            media_type="image/png",
            headers={"Content-Disposition": f'attachment; filename="{_safe_name(state)}_OD_UI_Heatmap_{period}.png"'}
        )
    return await checked(fetch)


@router.get('/state-heatmaps-download/{token}/zip')
async def download_state_heatmaps_zip(token: str, user=Depends(get_authenticated_user)):
    import io
    from services.state_heatmap_service import _safe_name
    def fetch():
        res = sessions.get_state_heatmaps(token, user, dpi=300)
        if not res or not res.get('zip_bytes'):
            raise HTTPException(404, "State heatmaps ZIP package is not available.")
        period = _safe_name(res.get('period') or 'month')
        return StreamingResponse(
            io.BytesIO(res['zip_bytes']),
            media_type="application/zip",
            headers={"Content-Disposition": f'attachment; filename="State_OD_UI_Heatmaps_{period}.zip"'}
        )
    return await checked(fetch)


@router.get('/state-heatmaps-download/{token}/excel')
async def download_state_heatmaps_excel(token: str, user=Depends(get_authenticated_user)):
    import io
    from services.state_heatmap_service import _safe_name
    def fetch():
        res = sessions.get_state_heatmaps(token, user, dpi=300)
        if not res or not res.get('excel_bytes'):
            raise HTTPException(404, "State heatmaps Excel data is not available.")
        period = _safe_name(res.get('period') or 'month')
        return StreamingResponse(
            io.BytesIO(res['excel_bytes']),
            media_type="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
            headers={"Content-Disposition": f'attachment; filename="State_OD_UI_Heatmap_Data_{period}.xlsx"'}
        )
    return await checked(fetch)


class EventTablesPayload(BaseModel):
    session_token: str
    result_token: Optional[str] = None
    start_date: Optional[str] = None
    end_date: Optional[str] = None
    thresholds: List[float] = Field(default_factory=lambda: [49.5])
    constituents: List[str] = Field(default_factory=lambda: ["Bihar", "Jharkhand", "Odisha", "West Bengal", "DVC"])


def _get_session_source(payload: EventTablesPayload, user):
    try:
        session = sessions.get_session(payload.session_token, user)
    except Exception:
        if payload.result_token:
            session, _ = sessions.get_result(payload.session_token, payload.result_token, user)
        else:
            raise
    raw_source = session.get('raw_bytes')
    if raw_source:
        return raw_source
    dataset = session.get('dataset', {})
    times = dataset.get('times', [])
    if not times:
        raise ValueError("No 1-minute frequency data available for the selected period.")
    import pandas as pd
    df = pd.DataFrame({
        'DATETIME_PARSED': pd.to_datetime(times, unit='s'),
        'FREQUENCY': dataset.get('frequency', [])
    })
    for entity in dataset.get('entities', []):
        name = entity.get('display_name', '')
        if 'actual' in entity:
            df[f"{name.upper()} ACTUAL"] = entity['actual']
        if 'schedule' in entity:
            df[f"{name.upper()} SCHEDULE"] = entity['schedule']
    return df


@router.post('/event-tables')
async def get_event_tables(payload: EventTablesPayload, user=Depends(get_authenticated_user)):
    def compute():
        from services.frequency_event_tables import generate_frequency_event_tables
        source = _get_session_source(payload, user)
        return generate_frequency_event_tables(
            source=source,
            start_date=payload.start_date,
            end_date=payload.end_date,
            thresholds=payload.thresholds,
            constituents=payload.constituents
        )
    return await checked(compute)


@router.post('/event-tables/excel')
async def download_event_tables_excel(payload: EventTablesPayload, user=Depends(get_authenticated_user)):
    import io
    def generate():
        from services.frequency_event_tables import generate_frequency_event_tables, generate_event_tables_excel
        source = _get_session_source(payload, user)
        tables_res = generate_frequency_event_tables(
            source=source,
            start_date=payload.start_date,
            end_date=payload.end_date,
            thresholds=payload.thresholds,
            constituents=payload.constituents
        )
        excel_bytes = generate_event_tables_excel(tables_res)
        return StreamingResponse(
            io.BytesIO(excel_bytes),
            media_type="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
            headers={"Content-Disposition": 'attachment; filename="Frequency_Event_Tables.xlsx"'}
        )
    return await checked(generate)


class FrequencyCurvesPayload(BaseModel):
    session_token: str
    result_token: Optional[str] = None
    start_date: Optional[str] = None
    end_date: Optional[str] = None
    comparison_periods: Optional[List[Dict[str, str]]] = None
    dpi: int = 300


@router.post('/frequency-curves')
async def get_frequency_curves(payload: FrequencyCurvesPayload, user=Depends(get_authenticated_user)):
    def compute():
        from services.frequency_curves_service import generate_all_frequency_curves
        source = _get_session_source(payload, user)
        res = generate_all_frequency_curves(
            source=source,
            start_date=payload.start_date,
            end_date=payload.end_date,
            comparison_periods=payload.comparison_periods,
            dpi=payload.dpi,
        )
        return {
            'success': True,
            'period': res['period'],
            'plots_base64': res['plots_base64'],
            'statistics': res['statistics'],
        }
    return await checked(compute)


@router.post('/frequency-curves/download/{curve_type}')
async def download_frequency_curve_plot(curve_type: str, payload: FrequencyCurvesPayload, user=Depends(get_authenticated_user)):
    import io
    def generate():
        from services.frequency_curves_service import generate_all_frequency_curves
        source = _get_session_source(payload, user)
        res = generate_all_frequency_curves(
            source=source,
            start_date=payload.start_date,
            end_date=payload.end_date,
            comparison_periods=payload.comparison_periods,
            dpi=400,
        )
        plots_bytes = res.get('plots_bytes', {})
        if curve_type not in plots_bytes:
            raise HTTPException(404, f"Curve plot '{curve_type}' not found.")
        filename_map = {
            'daily_min_duration': 'Daily_Minimum_and_Duration.png',
            'duration_curve': 'Frequency_Duration_Curve.png',
            'daily_profile': 'Average_Daily_Frequency_Profile.png',
        }
        filename = filename_map.get(curve_type, f"{curve_type}.png")
        return StreamingResponse(
            io.BytesIO(plots_bytes[curve_type]),
            media_type="image/png",
            headers={"Content-Disposition": f'attachment; filename="{filename}"'}
        )
    return await checked(generate)


@router.post('/frequency-curves/download-zip')
async def download_frequency_curves_zip(payload: FrequencyCurvesPayload, user=Depends(get_authenticated_user)):
    import io
    def generate():
        from services.frequency_curves_service import generate_all_frequency_curves
        source = _get_session_source(payload, user)
        res = generate_all_frequency_curves(
            source=source,
            start_date=payload.start_date,
            end_date=payload.end_date,
            comparison_periods=payload.comparison_periods,
            dpi=400,
        )
        if not res.get('zip_bytes'):
            raise HTTPException(404, "Frequency Curves ZIP package is not available.")
        return StreamingResponse(
            io.BytesIO(res['zip_bytes']),
            media_type="application/zip",
            headers={"Content-Disposition": 'attachment; filename="Frequency_Analysis_Curves.zip"'}
        )
    return await checked(generate)




class ContinuousDrawalPayload(BaseModel):
    session_token: str
    result_token: Optional[str] = None
    event_slots: Optional[List[Dict[str, Any]]] = None


@router.post('/continuous-drawal')
async def get_continuous_drawal(payload: ContinuousDrawalPayload, user=Depends(get_authenticated_user)):
    def fetch():
        session = sessions.get_session(payload.session_token, user)
        result = None
        if payload.result_token:
            try:
                _, result = sessions.get_result(payload.session_token, payload.result_token, user)
            except Exception:
                pass
        from services.frequency_compact_reports import build_continuous_drawal_data, build_event_charts_data
        continuous_data = build_continuous_drawal_data(session, result)
        event_charts = build_event_charts_data(session, result, custom_event_windows=payload.event_slots)
        return {
            'success': True,
            'continuous_data': continuous_data,
            'event_charts': event_charts,
        }
    return await checked(fetch)


@router.post('/run')
async def run(payload:RunPayload,user=Depends(get_authenticated_user)):
    def analyse():
        ranges=sessions.daily_ranges(payload.start_date,payload.end_date,[data(slot) for slot in payload.slots],preserve_events=True)
        return sessions.analyse(payload.session_token,user,ranges,event_type=payload.event_type)
    return await checked(analyse)


@router.post('/consolidate')
async def consolidate(payload:ConsolidatePayload,user=Depends(get_authenticated_user)):
    return await checked(sessions.consolidate_sources,[data(source) for source in payload.sources],user,event_type=payload.event_type)


@router.post('/table')
async def table(payload:ResultPayload,user=Depends(get_authenticated_user)):
    if payload.period_view:
        return await checked(sessions.result_period_table,payload.session_token,payload.result_token,user,payload.group,payload.period_view,
            payload.offset,payload.limit,payload.entity_offset,payload.entity_limit)
    return await checked(sessions.result_page,payload.session_token,payload.result_token,user,payload.group,payload.offset,payload.limit)


@router.post('/chart')
async def chart(payload:ResultPayload,user=Depends(get_authenticated_user)):
    return await checked(sessions.result_chart,payload.session_token,payload.result_token,user,payload.entity_id)


def export_result(payload,user):
    if payload.layout=='monthly-template':
        if payload.format not in {'docx','pdf'}:raise ValueError('Monthly template supports Word and PDF.')
        from services.frequency_monthly_report import export_monthly
        return export_monthly(payload,user)
    if payload.layout=='compact' or payload.format=='html' and payload.layout!='legacy':
        from services.frequency_compact_reports import export_compact
        return export_compact(payload,user)
    from services.frequency_event_reporting import supplements_excel,supplements_html,threshold_columns,threshold_rows,message_category_rows,MESSAGE_CATEGORY_COLUMNS,CHRONOLOGY_COLUMNS
    session,result=sessions.get_result(payload.session_token,payload.result_token,user)
    if result.get('event_type')=='high':
        from services.frequency_compact_reports import export_compact
        return export_compact(payload,user)
    if payload.format not in {'xlsx','docx','html','pdf'}:raise ValueError('Choose HTML, PDF, Excel or Word.')
    if any(group not in sessions.GROUPS for group in payload.performance_groups):raise ValueError('Invalid performance group.')
    if payload.include_entity_performance and not payload.performance_groups:raise ValueError('Select at least one performance group.')
    event_windows = result.get('event_windows', result['ranges'])
    event={'event_name':session['metadata'].get('filename') or 'Consolidated Frequency Analysis','start_time':result['summary']['analysis_start'],'end_time':result['summary']['analysis_end'],
        'lowest_frequency':result['summary']['minimum_frequency'],'threshold_analysis':result,'chronology':result['chronology'],'performance':{},'warnings':result['warnings'],'calculation_note':result['calculation_note'],'selection_note':f"Selected windows: {len(event_windows)}. Slot patterns (IST): "+', '.join(dict.fromkeys(str(_window_bounds(r)[0])[11:]+' - '+str(_window_bounds(r)[1])[11:]+(' (next date)' if str(_window_bounds(r)[0])[:10]!=str(_window_bounds(r)[1])[:10] else '') for r in event_windows))}
    options={**data(payload),'supplemental_events':[event],'include_existing_sections':False,'include_threshold_performance':True,'include_analysis_summary':True,
        'compact_html':True,'report_title':'Consolidated Frequency Analysis','start_time':event['start_time'],'end_time':event['end_time'],'rows':[]}
    chronology,physical_warnings=sessions.report_chronology(session,result) if payload.include_chronology else (result['chronology'],[])
    chronology_columns=[('event','Event'),*CHRONOLOGY_COLUMNS]
    event['chronology_columns']=chronology_columns
    event['chronology']=[{**row,'event':', '.join(str(index) for index,window in enumerate(event_windows,1) if _window_bounds(window)[0]<=row['timestamp']<_window_bounds(window)[1]),
        'timestamp':row['timestamp'].replace('T',' '),'message_type':' / '.join(row.get('message_categories') or [row['message_type']])} for row in chronology]
    event['warnings']=[*event['warnings'],*physical_warnings]
    categories=message_category_rows(chronology,result['messages_complete'])
    # Reuse the same cached-series calculations as the daily/event UI. Exports
    # retain all selected periods rather than just the visible page.
    entities=[entity for entity in session['dataset']['entities'] if payload.include_entity_performance and entity['group'] in payload.performance_groups]
    period_reports=[]
    state_reports={entity['display_name']:[] for entity in session['dataset']['entities'] if entity['group']=='State'}
    summary_columns=[('date','Date'),('event','Event'),('minimum_frequency','Minimum Hz'),('minimum_timestamp','At (IST)'),('covered_frequency_minutes','Covered min'),
        ('pct49.90','<49.90 (% selected)'),('pct49.70','<49.70 (% selected)'),('pct49.50','<49.50 (% selected)'),('longest','Longest <49.90 (IST)'),('block_pct','15-min mean <49.90 (%)')]
    for view in ('day','event'):
        rows,summaries=sessions.period_statistics(session,result,sessions.period_windows(result,view),entities)
        frequency_rows=[]
        for period in summaries:
            summary=period['summary']
            record={'date':period['date'],'event':period['event']}
            if summary:
                record.update({key:summary[key] for key in ('minimum_frequency','minimum_timestamp','covered_frequency_minutes')})
                record.update({f'pct{level}':values['selected_time_pct'] for level,values in summary['thresholds'].items()})
                low=summary['thresholds']['49.90']
                record.update(longest=(f"{low['longest_start']} - {low['longest_end']} ({low['longest_minutes']} min)" if low['longest_start'] else None),block_pct=low['block_mean_below_pct'])
            frequency_rows.append(record)
        period_reports.append((f'{view.title()} Frequency Statistics',summary_columns,frequency_rows))
        for state in state_reports:
            state_rows=[row for row in rows if row['group']=='State' and row['entity']==state]
            if payload.include_entity_performance and 'State' in payload.performance_groups:
                state_reports[state].append((f'{view.title()} Statistics',threshold_columns(),threshold_rows([{**row,'entity':row['entity']+f" | {row['date']}"+(f" Event {row['event']}" if row['event'] else '')} for row in state_rows])))
        for group in payload.performance_groups if payload.include_entity_performance else []:
            group_rows=[{**row,'entity':row['entity']+f" | {row['date']}"+(f" Event {row['event']}" if row['event'] else '')} for row in rows if row['group']==group]
            period_reports.append((f'{group} {view.title()} Statistics',threshold_columns(),threshold_rows(group_rows)))
    if payload.include_chronology:
        period_reports.append(('Category-wise Messages',MESSAGE_CATEGORY_COLUMNS,categories))
        for state in state_reports:
            state_reports[state].extend([('Category-wise Messages',MESSAGE_CATEGORY_COLUMNS,[row for row in categories if row['group']=='State' and row['entity']==state]),
                ('Chronology including Physical Regulation',chronology_columns,[row for row in event['chronology'] if row['entity_group']=='State' and row['state']==state])])
    event['period_reports']=period_reports
    event['state_reports']=state_reports
    if payload.format=='xlsx':
        return StreamingResponse(supplements_excel([event],options),media_type='application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',headers={'Content-Disposition':'attachment; filename="consolidated_frequency_analysis.xlsx"'})
    if payload.format=='docx':
        from routes.frequency_routes import download_docx
        import asyncio
        return asyncio.run(download_docx(options))
    states=[e for e in session['dataset']['entities'] if e['group']=='State']
    events=[]
    for entity in states:
      for index,window in enumerate(event_windows,1):
        start,end=_window_bounds(window)
        chart=sessions.chart_points(session['dataset'],[(start,end)],entity['entity_id'],limit=1200)
        points=chart['points']
        messages=[row for row in chronology if row['entity_id']==entity['entity_id'] and start<=row['timestamp']<end]
        events.append({'event_id':entity['entity_id']+f':{index}','event_index':index,'event_name':f'Event {index} | {start[:10]} | {start[11:]} - {end[11:]}','event_type':'low','state':entity['display_name'],'start_time':start,'end_time':end,
            'series':{'timestamps':[point['timestamp'] for point in points],'frequency':[point['frequency'] for point in points],'deviation':[point['deviation_mw'] for point in points]},
            'transmission_line_events':[row['action'] for row in messages if row.get('record_kind')=='physical'],
            'crms_messages':[{'timestamp':row['timestamp'],'message_no':row['message_no'],'remarks':row['message_details'],'category':row.get('message_categories') or [row['message_type']]} for row in messages if row.get('record_kind')!='physical']})
    if payload.format=='pdf':
        from routes.frequency_routes import download_pdf,generate_plot_base64
        from datetime import datetime
        import asyncio
        options['event_charts']=[]
        for chart_event in events:
            series=chart_event['series']
            if not series['timestamps']:continue
            try:
                image=generate_plot_base64({'series_timestamps':[stamp.replace('T',' ') for stamp in series['timestamps']],
                    'series_deviation':[float('nan') if value is None else value for value in series['deviation']],
                    'series_frequency':[float('nan') if value is None else value for value in series['frequency']],
                    'analysis_chart':True,'is_state':True,'plant_name':chart_event['state'],'crms_messages':chart_event['crms_messages'],'transmission_line_events':chart_event['transmission_line_events']},
                    datetime.fromisoformat(chart_event['start_time']),datetime.fromisoformat(chart_event['end_time']))
                options['event_charts'].append({'title':chart_event['state']+' | '+chart_event['event_name'],'image':image})
            except Exception as chart_err:
                print(f"Skipping chart image for {chart_event.get('state')}: {chart_err}")
        return asyncio.run(download_pdf(options))
    return {'success':True,'supplemental_html':supplements_html([event],options),'stacked_response':{'analysis':True,'title':event['event_name'],'state':states[0]['display_name'] if states else 'Frequency Analysis','states':[e['display_name'] for e in states],'events':events}}


@router.post('/export')
async def export(payload:ResultPayload,user=Depends(get_authenticated_user)):
    return await checked(export_result,payload,user)


class LongPeriodPlotPayload(BaseModel):
    start_date: str
    end_date: str
    start_time: Optional[str] = None
    end_time: Optional[str] = None


@router.post('/long-period-plot')
async def long_period_plot(payload: LongPeriodPlotPayload, user=Depends(get_authenticated_user)):
    from services.long_period_frequency_service import compute_long_period_plots
    try:
        return await compute_long_period_plots(
            payload.start_date,
            payload.end_date,
            payload.start_time,
            payload.end_time,
        )
    except ValueError as exc:
        raise HTTPException(400, str(exc)) from exc
    except Exception as exc:
        import traceback
        traceback.print_exc()
        raise HTTPException(500, f"Long period frequency analysis failed: {exc}") from exc


class LongPeriodExportPayload(BaseModel):
    format: str = "excel"
    event_type: str = "low"
    start_date: Optional[str] = None
    end_date: Optional[str] = None
    start_time: Optional[str] = None
    end_time: Optional[str] = None
    data: Optional[Dict[str, Any]] = None


@router.post('/long-period-export')
async def long_period_export(payload: LongPeriodExportPayload, user=Depends(get_authenticated_user)):
    import asyncio
    import io
    from services.long_period_export_service import (
        build_long_period_excel,
        build_long_period_html,
        build_long_period_pdf,
        build_long_period_word,
    )
    from services.long_period_frequency_service import compute_long_period_plots

    plot_data = payload.data
    if not plot_data:
        if not payload.start_date or not payload.end_date:
            raise HTTPException(400, "Provide plot data or start_date and end_date.")
        plot_data = await compute_long_period_plots(
            payload.start_date,
            payload.end_date,
            payload.start_time,
            payload.end_time,
        )

    fmt = (payload.format or "excel").strip().lower()
    ev = "high" if (payload.event_type or "").lower() == "high" else "low"
    stamp = f"{plot_data.get('start_date', 'report')}_{plot_data.get('end_date', '')}".strip("_")

    if fmt in {"excel", "xlsx"}:
        content = await asyncio.to_thread(build_long_period_excel, plot_data, ev)
        return StreamingResponse(
            io.BytesIO(content),
            media_type="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
            headers={"Content-Disposition": f'attachment; filename="Frequency_Analysis_{stamp}.xlsx"'},
        )
    if fmt == "html":
        content = build_long_period_html(plot_data, ev)
        return StreamingResponse(
            io.BytesIO(content.encode("utf-8")),
            media_type="text/html; charset=utf-8",
            headers={"Content-Disposition": f'attachment; filename="Frequency_Analysis_{stamp}.html"'},
        )
    if fmt in {"word", "docx"}:
        content = await asyncio.to_thread(build_long_period_word, plot_data, ev)
        return StreamingResponse(
            io.BytesIO(content),
            media_type="application/vnd.openxmlformats-officedocument.wordprocessingml.document",
            headers={"Content-Disposition": f'attachment; filename="Frequency_Analysis_{stamp}.docx"'},
        )
    if fmt == "pdf":
        content = await asyncio.to_thread(build_long_period_pdf, plot_data, ev)
        return StreamingResponse(
            io.BytesIO(content),
            media_type="application/pdf",
            headers={"Content-Disposition": f'attachment; filename="Frequency_Analysis_{stamp}.pdf"'},
        )
    raise HTTPException(400, f"Unsupported export format: {payload.format}")
