import styled from 'styled-components'
import { motion } from 'framer-motion'
import { breakpoints } from '../../../../styles'

const palette = {
  sand: '#dbc3ad',
  sandLight: '#EDE1D6',
  sandDark: '#C4AD98',
  brown: '#422e22',
  brownSoft: '#6b4a36',
  brownDeep: '#3a281d',
  white: '#ffffff',
}

export const HeroSection = styled.section`
  position: relative;
  display: grid;
  align-items: center;
  min-height: 100vh;
  min-height: 100svh;
  padding: clamp(96px, 12vh, 136px) 0 clamp(48px, 6vh, 72px);
  overflow: hidden;
  color: ${palette.brown};
  background:
    radial-gradient(60% 55% at 78% 42%, ${palette.sandLight} 0%, transparent 70%),
    linear-gradient(180deg, ${palette.sand} 0%, #d3b9a2 100%);

  @media (max-width: ${breakpoints.tablet}) {
    min-height: auto;
    padding: 84px 0 48px;
    background:
      radial-gradient(80% 40% at 50% 85%, ${palette.sandLight} 0%, transparent 70%),
      linear-gradient(180deg, ${palette.sand} 0%, #d3b9a2 100%);
  }
`

export const HeroContent = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1.15fr) minmax(0, 0.85fr);
  align-items: center;
  gap: clamp(32px, 4vw, 64px);
  width: 100%;

  @media (max-width: ${breakpoints.tablet}) {
    grid-template-columns: minmax(0, 1fr);
    gap: 32px;
    text-align: center;
  }
`

export const HeroText = styled(motion.div)`
  display: flex;
  flex-direction: column;
  align-items: flex-start;

  @media (max-width: ${breakpoints.tablet}) {
    align-items: center;
  }
`

export const Eyebrow = styled(motion.span)`
  display: inline-block;
  margin-bottom: 12px;
  font-size: 0.82rem;
  font-weight: 600;
  line-height: 1.5;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: ${palette.brownSoft};
  opacity: 1;

  /* Com o CRP o texto fica longo: reduz o espaçamento e permite quebra */
  @media (max-width: ${breakpoints.tablet}) {
    font-size: 0.75rem;
    letter-spacing: 0.08em;
    max-width: 320px;
    text-wrap: balance;
  }
`

export const HeroTitle = styled(motion.h1)`
  margin: 0 0 16px;
  font-family: 'DM Serif Display', serif;
  font-weight: 400;
  line-height: 1.14;
  font-size: clamp(2rem, 1.35rem + 3vw, 3.2rem);
  color: ${palette.brown};
  text-wrap: balance;

  /* Sem quebra de linha forçada para manter o ritmo e a fluidez */
  span {
    display: inline;
    font-style: italic;
    color: #2e1e15;
  }
`

export const HeroDescription = styled(motion.p)`
  margin: 0 0 28px;
  max-width: 500px;
  font-size: clamp(1rem, 0.95rem + 0.2vw, 1.1rem);
  line-height: 1.6;
  color: rgba(66, 46, 34, 0.92);

  @media (max-width: ${breakpoints.tablet}) {
    margin-bottom: 24px;
  }
`

export const HeroActions = styled(motion.div)`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 10px;
  width: 100%;

  @media (max-width: ${breakpoints.tablet}) {
    align-items: center;
  }
`

/*
 * Botão principal em marrom escuro com texto branco: contraste alto
 * (cerca de 13:1) e muito mais destaque sobre o fundo areia.
 *
 * Para voltar à versão branca, troque:
 *   background -> ${palette.white}
 *   color      -> ${palette.brownSoft}
 *   svg color  -> ${palette.brownSoft}
 */
export const HeroButton = styled.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  min-height: 56px;
  padding: 0 32px;
  border-radius: 999px;
  background: ${palette.brownDeep};
  color: ${palette.white};
  border: 1px solid ${palette.brownDeep};
  font-size: 1rem;
  font-weight: 600;
  line-height: 1.2;
  text-align: center;
  text-decoration: none;
  box-shadow: 0 12px 26px -8px rgba(66, 46, 34, 0.45);
  transition: transform 0.2s ease, box-shadow 0.2s ease, background 0.2s ease;

  svg {
    flex-shrink: 0;
    color: ${palette.white};
  }

  &:hover {
    transform: translateY(-2px);
    background: #2e1e15;
    box-shadow: 0 16px 30px -8px rgba(66, 46, 34, 0.55);
  }

  &:active {
    transform: scale(0.98);
  }

  &:focus-visible {
    outline: 3px solid ${palette.white};
    outline-offset: 3px;
    box-shadow: 0 0 0 6px ${palette.brownDeep};
  }

  @media (max-width: ${breakpoints.tablet}) {
    width: 100%;
    max-width: 380px;
    padding: 0 24px;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;

    &:hover,
    &:active {
      transform: none;
    }
  }
`

export const TrustHint = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 0.9rem;
  color: ${palette.brown};
  font-weight: 500;
  padding-left: 4px;

  svg {
    flex-shrink: 0;
    color: ${palette.brown};
  }

  @media (max-width: ${breakpoints.tablet}) {
    padding-left: 0;
  }
`

export const Visual = styled(motion.div)`
  position: relative;
  justify-self: center;
  width: 100%;
  max-width: 430px;
  aspect-ratio: 4 / 5;

  &::before {
    content: '';
    position: absolute;
    inset: 0;
    border: 1.5px solid rgba(66, 46, 34, 0.22);
    border-radius: 999px 999px 32px 32px;
    transform: translate(12px, 12px);
  }

  @media (max-width: ${breakpoints.tablet}) {
    max-width: min(290px, 78vw);

    &::before {
      transform: translate(8px, 8px);
    }
  }
`

export const ImageFrame = styled.div`
  position: relative;
  width: 100%;
  height: 100%;
  overflow: hidden;
  border-radius: 999px 999px 32px 32px;
  background: ${palette.sandDark};
  box-shadow: 0 20px 40px -18px rgba(66, 46, 34, 0.4);

  img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center top;
  }
`

/* Botão flutuante de WhatsApp: só aparece no tablet/mobile */
export const FloatingWhatsApp = styled.a`
  display: none;

  @media (max-width: ${breakpoints.tablet}) {
    position: fixed;
    right: 16px;
    bottom: calc(16px + env(safe-area-inset-bottom, 0px));
    z-index: 50;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 58px;
    height: 58px;
    border-radius: 50%;
    background: ${palette.brownDeep};
    color: ${palette.white};
    box-shadow: 0 10px 24px -6px rgba(66, 46, 34, 0.55);
    transition: transform 0.2s ease;

    &:active {
      transform: scale(0.94);
    }

    &:focus-visible {
      outline: 3px solid ${palette.white};
      outline-offset: 3px;
      box-shadow: 0 0 0 6px ${palette.brownDeep};
    }
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`