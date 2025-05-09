import styled from "styled-components";

// * En "grundknapp" som alla knappar baseras på.
export const StyledButton = styled.button`
  border: none;
  color: ${(props) => (props.$variant === "outline" ? "var(--turquoise)" : "var(--white)")};
  background: none;
  transition: 0.5s all ease-out;
  cursor: pointer;
  width: 100%;
  &:hover {
    background-color: ${(props) => (props.$variant === "noBackground" ? "none" : "var(--white)")};
    color: var(--turquoise);
  }
`;

export const TurquoiseButton = styled(StyledButton)`
  display: flex;
  gap: 1rem;
  justify-content: center;
  background: ${(props) => (props.$variant === "outline" ? "none" : "var(--turquoise)")};
  border: ${(props) => (props.$variant === "outline" ? "1px solid var(--turquoise)" : "none")};
  padding: 0.75rem 2rem;
  margin: 1.25rem 0rem;
  border-radius: 3px;
  font-family: var(--fira-sans);
  font-size: var(--lg);
  font-weight: var(--semibold);
`;

export const CountButtonDecrease = styled(StyledButton)`
  border-right: 1px solid var(--pink);
  padding: 0.5rem 0rem;
  font-family: var(--fira-sans);
  font-size: var(--xl);
  font-weight: var(--semibold);
`;

export const CountButtonIncrease = styled(StyledButton)`
  border-left: 1px solid var(--pink);
  padding: 0.5rem 0rem;
  font-family: var(--fira-sans);
  font-size: var(--xl);
  font-weight: var(--semibold);
`;

export const DeleteButton = styled(StyledButton)`
  width: auto;
  height: auto;
  position: absolute;
  top: 45%;
  left: 85%;

  &:hover {
    background-color: "#000000";
    color: var(--turquoise);
  }
`;

// * Genom att skicka med attribut här slipper man skriva in type på varje plats där komponenten används (DRY-principen).
export const SubmitButton = styled(StyledButton).attrs({
  type: `submit`,
})`
  width: auto;
`;

// * Exempel på varianter och props: https://www.youtube.com/watch?v=6Z5nHf1jT5Y&list=PLC3y8-rFHvwgu-G08-7ovbN9EyhF_cltM&index=9&ab_channel=Codevolution
