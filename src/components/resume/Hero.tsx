import { type ReactElement, useState } from 'react';

import { resume } from '../../content/resume';
import { DiagonalArrow } from './Arrow';

function Watch(): ReactElement {
  const [position, setPosition] = useState(72);
  const [animate, setAnimate] = useState(false);

  function moveToEndpoint(value: 0 | 100): void {
    setAnimate(true);
    setPosition(value);
  }

  // Express travel as a fraction of the diagram height without measuring layout.
  function layerStyle(travel: number) {
    return {
      transform: `translate3d(0, calc(var(--diagram-height) * ${(travel * position) / 100}), 0)`,
    };
  }

  return (
    <figure className="watch">
      <div aria-hidden="true" className="diagram" data-animate={animate}>
        <div className="axis" />
        <div className="part bridge" style={layerStyle(0.22)}>
          <span>Structure</span>
        </div>
        <div className="part dial" style={layerStyle(-0.05)}>
          <span>Interaction</span>
        </div>
        <div className="part glass" style={layerStyle(-0.33)}>
          <span>Data</span>
        </div>
      </div>
      <div className="controls">
        <button onClick={() => moveToEndpoint(0)} type="button">
          Assemble
        </button>
        <input
          aria-label="Watch layer separation"
          aria-valuetext={`${Math.round(position)}% exploded`}
          max="100"
          min="0"
          onChange={(event) => {
            setAnimate(false);
            setPosition(event.currentTarget.valueAsNumber);
          }}
          step="any"
          style={{ backgroundSize: `${position}% 4px, 100% 4px` }}
          type="range"
          value={position}
        />
        <button onClick={() => moveToEndpoint(100)} type="button">
          Explode
        </button>
      </div>
    </figure>
  );
}

export function Hero(): ReactElement {
  return (
    <header>
      <nav aria-label="Main">
        <span className="font-serif">ST</span>
        <a href="#work">Work</a>
        <a href="#about">About</a>
        <a href={resume.contact[0].href}>
          Email <DiagonalArrow />
        </a>
      </nav>
      <div className="hero">
        <div className="intro">
          <h1 className="font-serif">
            Simon
            <br />
            <span> Taggart</span>
          </h1>
          <p className="location">Product Engineer　/　Redwood City, CA</p>
          <p>{resume.intro[0]}</p>
        </div>
        <Watch />
      </div>
    </header>
  );
}
