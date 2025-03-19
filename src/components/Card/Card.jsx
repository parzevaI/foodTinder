import React from 'react';
import styled from 'styled-components';

import { COLORS } from '../../constants.js';
import { formatPrice } from '../../utils.js';

import {
  motion,
  usePresenceData,
  useMotionValue,
  useMotionValueEvent,
  useTransform,
  animate,
} from 'motion/react';


function Card({
  rating,
  displayName,
  primaryTypeDisplayName,
  priceLevel,
  formattedAddress,
  photos,
  id,
  index,
  nextCard,
  setLiked,
}) {

  const [image, setImage] = React.useState('')

  React.useEffect(() => {

    async function getImage() {
      const {Photo} = await google.maps.importLibrary("places")
      const image = new Photo(photos[0])
      setImage(image.getURI())
    }
    getImage()

  }, [])

  // const image = photos // comment for API


  const x = useMotionValue(0)
  const y = useMotionValue(0)

  useMotionValueEvent(x, "change", (latest) => { // might be able to remove this by referencing usePresenceData()
    if (latest > 10 && latest < 600) {
      setLiked(1)
      // maybe swap this with setDirection for the buttons
    } else if (latest < -10 && latest > -600) {
      setLiked(-1)
    } else {
      setLiked(0)
    }
  })
  

  const rotate = useTransform(x, [-300, 0, 300], [16, 0, -16])

  return (
      <CardWrapper
        drag
        dragMomentum={false}

        initial={false}
        animate={{
          scale: index == 0 ? 1 : 0.95
        }}
        transition={{
          duration: 0.3
        }}

        style={{
          x,
          y,
          rotate: rotate,
        }}
        onDragEnd={(event, info) => {
          if (Math.abs(x.prev) > 200 || Math.abs(info.velocity.x) > 100) {

            // NEXT CARD
            if (x.prev > 0) {
              nextCard(1)
            } else {
              nextCard(-1)
            }

          } else {

            // KEEP CARD
            animate(x, 0, {type: "spring", duration: 0.5})
            animate(y, 0, {type: "spring", duration: 0.5})

          }
        }}
        exit={{
          x: 1000 * usePresenceData(),
          zIndex: 2
        }}
      >
        <Info>
          <Tag>
            <Rating>{rating}</Rating>
            <Star src="../../../lib/icons/star.svg" />
          </Tag>

          <Name>{displayName}</Name>

          <Detail>
            <Icon src="../../../lib/icons/menu.svg" />
            <Text>{primaryTypeDisplayName} · {formatPrice(priceLevel)}</Text>
          </Detail>

          <Detail>
            <Icon src="../../../lib/icons/distance.svg" />
            <Text>{formattedAddress}</Text>
          </Detail>
        </Info>

        <Image src={image} />
        {
          // needs an alt image bc some aren't loading
          // would be nice to fix the not loading thing but an alt is good anyway
        }

      </CardWrapper>
  )
}


const CardWrapper = styled(motion.div)`
  display: inline-block;
  width: 100%;
  height: 100%;
  border-radius: 12px;
  overflow: hidden;
  position: absolute;

  &:hover {
    cursor: grab;
  }
  &:active {
    cursor: grabbing;
  }

`;

const Image = styled.img`
  height: 99%; /* weird line at the bottom */
  width: 100%;
  display: block;
  object-fit: cover;
  object-position: 50% 50%;
  pointer-events: none;
  user-select: none;

  &:before {
    content: ' ';
    display: block;
    width: 100%;
    height: 100%;
    background-image: url(${'../../../lib/images/fallback.png'});
  }
`;

const Info = styled.div`
  width: 100%;
  height: 100%;
  position: absolute;
  background: linear-gradient(
    0deg,
    hsl(0deg 0% 0% / 1) 0%,
    hsl(0deg 0% 0% / 0.75) 10%,
    hsl(0deg 0% 0% / 0) 30%
  );
  pointer-events: none;

  display: flex;
  flex-direction: column;
  gap: 4px;
  color: ${COLORS.white};
  align-items: start;
  justify-content: end;
  padding: 16px;
  border-radius: 12px;
`;

const Tag = styled.div`
  background: ${COLORS.teal};
  padding: 6px 10px 6px;
  border-radius: 1000px;
  display: flex;
  align-items: center;
  gap: 6px;
`;

const Rating = styled.p`
  font-size: 0.85rem;
  font-weight: 900;
  line-height: 1;
  transform: translateY(1px); /* optical alignment */
`;

const Star = styled.img`
  width: 14px;
  display: block;
  transform: translateY(-0.5px); /* optical alignment */
`;

const Name = styled.h2`
  font-size: 1.8rem;
  font-weight: 900;
  text-align: left;
  line-height: 1.2;
  margin-bottom: 4px;
`;

const Detail = styled.div`
  display: flex;
  gap: 8px;
  width: 100%;
`;

const Icon = styled.img`
  width: 20px;
`;

const Text = styled.p`
  flex: 1;
  font-size: 0.9rem;
  font-weight: 700;
  text-align: left
`;


export default Card
