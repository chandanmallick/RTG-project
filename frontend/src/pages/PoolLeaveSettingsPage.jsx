import React from "react";
import { Box, Typography, Paper, Stack } from "@mui/material";
import { Settings } from "lucide-react";
import AppShell from "../components/layout/AppShell";
import PoolLeaveSettingsTab from "../components/crew/PoolLeaveSettingsTab";

export default function PoolLeaveSettingsPage() {
  return (
    <AppShell>
      <Box sx={{ minHeight: "100vh", bgcolor: "#F3F6F5", px: { xs: 2, md: 3.5 }, py: 3 }}>
        <Box sx={{ maxWidth: 1120, mx: "auto" }}>
          <Paper
            elevation={0}
            sx={{
              p: 2,
              mb: 2,
              borderRadius: 2.5,
              border: "1px solid #DCE5E2",
              background: "linear-gradient(135deg, #133B5C 0%, #03624C 100%)",
              color: "#FFFFFF",
            }}
          >
            <Stack direction="row" spacing={1.5} alignItems="center">
              <Settings size={22} />
              <Box>
                <Typography variant="h6" sx={{ fontWeight: 800, lineHeight: 1.2 }}>
                  Replacement Pool &amp; Leave Settings
                </Typography>
                <Typography sx={{ fontSize: 12, opacity: 0.88 }}>
                  Admin control for pool logic, manual vs auto live allocation, execution mode, and leave approval rules
                </Typography>
              </Box>
            </Stack>
          </Paper>

          <PoolLeaveSettingsTab />
        </Box>
      </Box>
    </AppShell>
  );
}

