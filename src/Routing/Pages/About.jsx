import React from 'react'
import UseReducerHook from '../../UseReducerAndUseRef/UseReducerHook'
import UserRef from '../../UseReducerAndUseRef/UserRef'
import UserRefs from '../../UseReducerAndUseRef/UserRefs'
import './About.css'

export const About = () => {
  return (
    <section className="about-page">
      <h1>About</h1>
      <p>This demo shows routing, products, cart, and detail navigation.</p>
      {/* <UseReducerHook /> */}
      <div className="about-widgets">
        <UserRef />
        <UserRefs />
      </div>
    </section>
  )
}
