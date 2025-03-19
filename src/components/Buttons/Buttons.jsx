import React from 'react';
import styled from 'styled-components';

import { COLORS } from '../../constants.js';

import { motion } from 'motion/react';


function Buttons({ liked, nextCard }) {

  return (
    <Wrapper>

      <Button
        id="dislike"
        style={{
          scale: liked == -1 ? 1.2 : liked == 1 ? 0 : 1
        }}
        onClick={() => {
          nextCard(-1)
        }}
      >
        <Icon
          id="cross"
          src="../../../lib/icons/cross.svg"
          style={{
            scale: liked == -1 ? 7 : 1
          }}
        />
        <SmallIcon
          id="small-cross"
          src="../../../lib/icons/small-cross.svg"
          initial={false}
          animate={{
            scale: liked == -1 ? 1 : 0
          }}
        />
      </Button>

      <Button
        id="like"
        style={{
          scale: liked == 1 ? 1.2 : liked == -1 ? 0 : 1
        }}
        onClick={() => {
          nextCard(1)
        }}
      >
        <Icon
          id="heart"
          src="../../../lib/icons/heart.svg"
          style={{
            scale: liked == 1 ? 4 : 1
          }}
        />
        <SmallIcon
          id="small-heart"
          src="../../../lib/icons/small-heart.svg"
          initial={false}
          animate={{
            scale: liked == 1 ? 1 : 0
          }}
        />
      </Button>

    </Wrapper>
  )
}

const Wrapper = styled.div`
  background: black;
  text-align: center;
  padding: 16px;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 80px;
`;

const Button = styled(motion.button)`
  border-radius: 50%;
  padding: 14px;
  background: ${COLORS.mediumGray};
  border: 1px solid ${COLORS.lightGray};

  display: flex;
  align-items: center;
  justify-content: center;

  overflow: hidden;
  will-change: transform;
  transition: transform 200ms;

  position: relative;

  touch-action: none; /* removes delay on mobile */
`;

const Icon = styled(motion.img)`
  --size: 40px;
  width: var(--size);
  height: var(--size);
  display: block;
  user-select: none;
  will-change: transform;
  transition: transform 300ms;
`;

const SmallIcon = styled(motion.img)`
  --size: 40px;
  width: var(--size);
  height: var(--size);
  transition: --size 200ms;
  position: absolute;
  inset: 0;
  margin: auto;
`;


export default Buttons
