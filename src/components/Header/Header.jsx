import React from 'react';
import styled from 'styled-components';

import { COLORS } from '../../constants.js';


function Header({ sessionID }) {
  return (
    <Wrapper>
      <Logo src="../../../lib/icons/food.svg" />
      <Heading><Emphasis>food</Emphasis> tinder</Heading>
      <ShareBtn
        id="share"
        onClick={() => navigator.share({
          title: "Tinder Link",
          text: "Share this link to tinder some foods!",
          url: `https://google.com/${sessionID}` // replace with the url of the site
        })}
      >
          <Share src="../../../lib/icons/share.svg" />
      </ShareBtn>
    </Wrapper>
  )
}



const Wrapper = styled.header`
  padding: 6px 14px 9px;
  background: transparent;
  z-index: 2;
  display: flex;
  align-items: end;
  gap: 2px;
`;

const Logo = styled.img`
  --size: 37px;
  width: var(--size);
  height: var(--size);
  user-select: none;
`;

const Heading = styled.h1`
  font-size: 1.7rem;
  font-weight: 900;
  color: ${COLORS.primary};
  transform: translateY(8px);
`;

const Emphasis = styled.span`
  color: hsl(356deg, 94.7%, 93.1%);
  display: inline-block;
  transform: rotate(10deg);
`;

const ShareBtn = styled.button`
  margin-left: auto;
  border-radius: 50%;
  background: ${COLORS.mediumGray};
  border: 1px solid ${COLORS.lightGray};
  height: 38px;
  aspect-ratio: 1;
  transform: translateY(3px) translateX(-3px);
  position: relative;
  
  &:hover {
    cursor: pointer;
  }
`;

const Share = styled.img`
  position: absolute;
  inset: 0;
  margin: auto;
  --size: 25.2px;
  width: var(--size);
  height: var(--size);
  user-select: none;
`;


export default Header
