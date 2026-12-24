import React from 'react'
import Skyflow, { ThreeDS } from 'skyflow-js'

const use3DS = ():typeof ThreeDS => {
  return React.useMemo(() => Skyflow.ThreeDS, [])
}

export default use3DS
