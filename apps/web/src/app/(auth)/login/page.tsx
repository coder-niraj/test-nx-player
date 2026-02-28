"use client";

import styled from "@emotion/styled";
import { css } from "@emotion/react";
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
      <div>login</div>
     
    </StyledPage>
  );
}