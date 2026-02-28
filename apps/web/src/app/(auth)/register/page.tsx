"use client";
import {
  Box,
  Button,
  Container,
  Paper,
  TextField,
  Typography,
  Tabs,
  Tab,
  Card,
  Link,
  Divider,
  FormLabel,
  Checkbox,
  FormControl,
  FormControlLabel,
  Grid,
} from "@mui/material";
import { css } from "@emotion/react";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function Index() {
  // 0 = Login, 1 = Register
  const router = useRouter()
  return (

    <Container maxWidth="sm" sx={{ mt: 5 }}>
      <Card variant="outlined" sx={{ p: 3 }}>
        <Typography fontSize={"25px"} textAlign={'center'} css={css`
          padding: 10px 10px;
          `}>
          Register
        </Typography>
        <br/>
        <Box
          component="form"
          noValidate
          sx={{ display: "flex", flexDirection: "column", gap: 2 }}
        >

          <Grid container spacing={5}>
            <Grid size={6}>
              <FormControl fullWidth>

                <TextField
                  id="firstName"
                  type="text"
                  name="firstName"
                  placeholder="Enter First Name"
                  autoFocus
                  required
                  fullWidth
                />
              </FormControl>

            </Grid>
            <Grid size={6}>
              <FormControl fullWidth>
                <Box sx={{ display: "flex", justifyContent: "space-between" }}>

                </Box>
                <TextField
                  id="lastName"
                  name="lastName"
                  placeholder="Enter Last Name"
                  type="text"
                  required

                  fullWidth
                />
              </FormControl>
            </Grid>

          </Grid>
          <Grid container spacing={5}>
            <Grid size={6}>
              <FormControl fullWidth>
                <TextField
                  id="email"
                  type="email"
                  name="email"
                  placeholder="your@email.com"
                  autoComplete="email"
                  autoFocus
                  required
                  fullWidth
                />
              </FormControl>

            </Grid>
            <Grid size={6}>
              <FormControl fullWidth>
                <Box sx={{ display: "flex", justifyContent: "space-between" }}>

                </Box>
                <TextField
                  id="password"
                  name="password"
                  placeholder="••••••"
                  type="password"
                  autoComplete="current-password"
                  required
                  fullWidth
                />
              </FormControl>
              
            </Grid>
          </Grid>
         <Grid container >
                       <Grid size={6}>
         
                         <FormControlLabel
                           control={<Checkbox value="remember" color="primary" />}
                           label="Show Password"
                         />
                       </Grid>
                       <Grid size={6}>
                         <Link
                           component="button"
                           type="button"
                           variant="body2"
                           css={css`padding-top:18px;`}
                           sx={{ alignSelf: "baseline" }}
                         >
                           Forgot your password?
                         </Link>
                       </Grid>
                     </Grid>

          <Button type="submit" variant="contained" fullWidth>
            Sign in
          </Button>
          <Typography sx={{ textAlign: "center" }}>
            have an account?{" "}
            <Link style={{ cursor: "pointer" }} onClick={() => router.push('/login')} variant="body2">
              Sign in
            </Link>
          </Typography>



          <Divider>or</Divider>

          <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
            <Button
              fullWidth
              variant="outlined"
              onClick={() => alert("Sign in with Google")}
            >
              Sign in with Google
            </Button>

          </Box>
        </Box>
      </Card>

    </Container>
  );
}