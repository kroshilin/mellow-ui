import { createComponent } from '@lit/react'
import React from 'react'
import { MellowButton } from '../components/button/button.js'

export const MellowButtonReact = createComponent({
  tagName: 'mellow-button',
  elementClass: MellowButton,
  react: React,
})
