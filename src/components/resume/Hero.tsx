import { type ReactElement, useState } from 'react';

import { resume } from '../../content/resume';
import { DiagonalArrow } from './Arrow';

function Watch(): ReactElement {
  const [position, setPosition] = useState(72);
  const separation = position / 100;

  return (
    <figure className="watch">
      <div aria-hidden="true" className="diagram">
        <div className="axis" />
        <div className="part bridge" style={{ top: `${32 + 22 * separation}%` }}>
          <span>Structure</span>
        </div>
        <div className="part dial" style={{ top: `${29 - 5 * separation}%` }}>
          <span>Interaction</span>
        </div>
        <div className="part glass" style={{ top: `${25 - 33 * separation}%` }}>
          <span>Data</span>
        </div>
      </div>
      <div className="controls">
        <button onClick={() => setPosition(0)} type="button">
          Assemble
        </button>
        <input
          aria-label="Watch layer separation"
          aria-valuetext={`${position}% exploded`}
          max="100"
          min="0"
          onChange={(event) => setPosition(event.currentTarget.valueAsNumber)}
          style={{ backgroundSize: `${position}% 4px, 100% 4px` }}
          type="range"
          value={position}
        />
        <button onClick={() => setPosition(100)} type="button">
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
