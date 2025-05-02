import styled from "styled-components";

export const StyledButton = styled.button`
  border: none;
  color: ${(props) => (props.variant === "outline" ? "#4caf50" : "#FAFAFA")};
  background: none;
  transition: 0.5s all ease-out;
  cursor: pointer;
  width: 100%;
  &:hover {
    background-color: var(--white);
    color: var(--turquoise);
  }
`;

export const TurquoiseButton = styled(StyledButton)`
  background: var(--turquoise);
  padding: 0.75rem 2rem;
  margin: 1.25rem 0rem;
  border-radius: 3px;
  font-family: var(--fira-sans);
  font-size: var(--lg);
  font-weight: var(--semibold);
`;

export const CountButton = styled(StyledButton)`
  grid-column: ${(props) => (props.variant === "column-3" ? "3" : "1")};

  border-top: 1px solid var(--pink);
  border-right: ${(props) => (props.variant === "1px solid var(--pink)" ? "none" : "1")};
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

export const FancyButton = styled(StyledButton)`
  background-image: linear-gradient(to right,rgb(98, 85, 43) 0%, #fda085 100%);
  border none
`;

// * Genom att skicka med attribut här slipper man skriva in type på varje plats där komponenten används (DRY-principen).
export const SubmitButton = styled(StyledButton).attrs({
  type: `submit`,
})`
  box-shadow: 0 9px #999;
  &:active {
    background-color: ${(props) => (props.variant !== `outline` ? "#FFF" : "4caf50")};
    box-shadow: 0 5px #666;
    transform: translateY/4px;
  }
`;

// Exempel på varianter och props från youtubeklippet: https://www.youtube.com/watch?v=6Z5nHf1jT5Y&list=PLC3y8-rFHvwgu-G08-7ovbN9EyhF_cltM&index=9&ab_channel=Codevolution

// export const StyledButton = styled.button`
//   border: none;
//   color: ${(props) => (props.variant === "outline" ? "#4caf50" : "#FFF")};
//   background: none;
//   font-weight: 700;
//   font-size: 1.5rem;
//   transition: 0.5s all ease-out;
//   padding: 15px 32px;
//   cursor: pointer;
// background-color: ${(props) => (props.variant === "outline" ? "#FFF" : "#4caf50")};
// color: ${(props) => (props.variant === "outline" ? "#4caf50" : "#FFF")};
//   &:hover {
//     background-color: ${(props) => (props.variant !== "outline" ? "#FFF" : "#4caf50")};
//     color: ${(props) => (props.variant !== "outline" ? "#4caf50" : "#FFF")};
//   }
// `;
