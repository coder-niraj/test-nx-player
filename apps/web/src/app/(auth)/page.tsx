"use client";

import styled from "@emotion/styled";
import { css } from "@emotion/react";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
} from "firebase/auth";
const StyledPage = styled.div`
  .page {
  }
`;

export default function Index() {

  const login = () => {
    console.log("Login clicked");
  };

  return (
    <StyledPage>
      <div>hello</div>
     
    </StyledPage>
  );
}