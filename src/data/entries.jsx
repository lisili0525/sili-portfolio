import { ComputerContent } from '../components/content/ComputerContent.jsx';
import { NotebookContent } from '../components/content/NotebookContent.jsx';

export const entries = {
  music:{label:'From my piano',title:'At the piano',body:(<><p>Music is part of my life, both listening and playing.</p><p className="note">Choose a recording to listen.</p></>)},
  coffee:{label:'Coffee, slowly',title:'Something brewing',body:(<><p>I enjoy making my own coffee, exploring different beans and brewing techniques, and discovering local coffee shops.</p><h3>From a cup to code</h3><p>CoffeeHeads is also one of my technical projects: a full-stack web application built with Java, Spring Boot, React, PostgreSQL, and Redis.</p><button className="inline-link" data-entry="workstation">Open workstation projects ↗</button><p className="note">This journal has room for beans, brewing experiments, and café memories as I choose what to share.</p></>)},
  workstation:{label:'Projects, mathematics & modeling',title:'At my workstation',body:<><ComputerContent /><hr /><NotebookContent /></>},
  photos:{label:'People & little moments',title:'The photo album',body:null},
  milestones:{label:'Along the way',title:'Pages on the calendar',body:null},
  tennis:{label:'Away from the keyboard',title:'On the court',body:(<><p>I like playing tennis. The rackets and basket are a little reminder that there is life beyond a notebook or screen.</p><p className="note">Court photos and personal stories will go here once I've chosen them.</p></>)},
  cats:{label:'The actual residents',title:'Viola & Java',body:(<><h3>Viola</h3><p>The older, brave, quieter one. A black-and-white cat who heads outside and returns with confidence.</p><h3>Java</h3><p>The younger orange tabby. She might spend a long time at the window watching Viola outside, but she especially loves to play. Really loves to play.</p><p className="note">Click a cat in the room to meet her. She will pause to greet you, enjoy a short pet or play session, then wander off in her own time. Press Escape to give her space.</p><button className="inline-link" data-entry="cats" data-cat="viola" data-cat-interaction="pet">Pet Viola</button> <button className="inline-link" data-entry="cats" data-cat="java" data-cat-interaction="play">Play with Java</button></>)}
};
