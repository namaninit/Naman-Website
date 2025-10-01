import React from 'react'
import profile from '../profile'


export default function Skills(){
return (
<section class="section__container service__container" id="skills">
        <h2 class="section__header">My Skills</h2>
        <div class="service__grid">
            <div class="service__card">
                <span><i class="ri-code-fill"></i></span>
                <h4>Programming Languages</h4>
                <p>Java , JavaScript , HTML , CSS , SQL , TypeScript.</p>
            </div>
            <div class="service__card">
                <span><i class="ri-code-line"></i></span>
                <h4>Frameworks</h4>
                <p>React.js , Node.js , AngularJS , Servlets , Bootstraps.</p>
            </div>
            <div class="service__card">
                <span><i class="ri-code-line"></i></span>
                <h4>Libraries & Tools</h4>
                <p>JDBC , Git/GitHub , Media Query , MySQL , Figma, Json.</p>
            </div>
        </div>
    </section>
)
}