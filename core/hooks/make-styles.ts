/*
  Copyright (c) 2026 Skyflow, Inc.
*/
const useMakeSkyflowStyles = (
  styles: Record<string, unknown> = {},
): (() => Record<string, unknown>) =>
  function useStyles() {
    return styles
  }

export default useMakeSkyflowStyles
