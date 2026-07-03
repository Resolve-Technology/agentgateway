version: alpha
name: Reform Design System
description: >-
  Visual identity for Reform product interfaces. This document defines the
  brand's color intent, type scale, spacing rhythm, shape language, and core
  component behavior so design agents can produce consistent UI decisions.
colors:
  primary: "#3da2db"
  primary-muted: "#79d3ff"
  primary-hover: "#0074a9"
  on-primary: "#ffffff"
  fg-default: "#31394D"
  fg-muted: "#748AA1"
  fg-subtle: "#b8c5d3"
  bg-canvas: "#ffffff"
  bg-surface: "#ffffff"
  bg-muted: "#E5E9F2"
  border-default: "#e5e9f2"
  border-strong: "#B8C5D3"
  secondary-strong: "#31394D"
  danger: "#F65858"
  success: "#29CB97"
  warning: "#FEC400"
  info: "#4072ee"
  grey-100: "#E5E9F2"
  grey-200: "#B8C5D3"
  grey-300: "#9AABBE"
  grey-400: "#748AA1"
  reform-blue: "#3EA3DC"
  reform-green: "#A1C52B"
  reform-orange: "#E29736"
  reform-purple: "#4E358A"
  reform-red: "#C62A28"
typography:
  h1:
    fontFamily: Mukta Mahee
    fontSize: 3.25rem
    fontWeight: 600
  h2:
    fontFamily: Mukta Mahee
    fontSize: 1.5rem
    fontWeight: 600
  h3:
    fontFamily: Mukta Mahee
    fontSize: 1.125rem
    fontWeight: 600
  h4:
    fontFamily: Mukta Mahee
    fontSize: 1rem
    fontWeight: 600
  h5:
    fontFamily: Mukta Mahee
    fontSize: 0.875rem
    fontWeight: 600
  h6:
    fontFamily: Mukta Mahee
    fontSize: 0.75rem
    fontWeight: 600
  subtitle1:
    fontFamily: Mukta Mahee
    fontSize: 1rem
    fontWeight: 400
  subtitle2:
    fontFamily: Mukta Mahee
    fontSize: 0.75rem
    fontWeight: 500
  body1:
    fontFamily: Mukta Mahee
    fontSize: 1rem
    fontWeight: 500
  body2:
    fontFamily: Mukta Mahee
    fontSize: 0.875rem
    fontWeight: 500
  button:
    fontFamily: Mukta Mahee
    fontSize: 0.875rem
    fontWeight: 500
    lineHeight: 1.125rem
  overline:
    fontFamily: Mukta Mahee
    fontSize: 0.625rem
    fontWeight: 500
rounded:
  none: 0px
  sm: 0px
  md: 0px
  lg: 0px
  full: 9999px
spacing:
  px: 1px
  xxs: 2px
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
  xxl: 40px
  section: 48px
  gutter: 64px
  max: 80px
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    rounded: "{rounded.none}"
    padding: 8px 16px
  button-secondary:
    backgroundColor: "{colors.bg-surface}"
    textColor: "{colors.fg-default}"
    typography: "{typography.button}"
    rounded: "{rounded.none}"
    padding: 8px 16px
  button-ghost:
    backgroundColor: "{colors.bg-canvas}"
    textColor: "{colors.primary}"
    typography: "{typography.button}"
    rounded: "{rounded.none}"
    padding: 8px 16px
  button-danger:
    backgroundColor: "{colors.danger}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    rounded: "{rounded.none}"
    padding: 8px 16px
  text-body:
    backgroundColor: "{colors.bg-canvas}"
    textColor: "{colors.fg-default}"
    typography: "{typography.body1}"
  text-caption:
    textColor: "{colors.fg-muted}"
    typography: "{typography.subtitle2}"
  text-hint:
    textColor: "{colors.fg-subtle}"
    typography: "{typography.body2}"
  surface-muted:
    backgroundColor: "{colors.bg-muted}"
    textColor: "{colors.fg-default}"
    typography: "{typography.body2}"
  link-primary-hover:
    textColor: "{colors.primary-hover}"
    typography: "{typography.body1}"
  soft-accent-fill:
    backgroundColor: "{colors.primary-muted}"
    textColor: "{colors.fg-default}"
    typography: "{typography.body2}"
  separator-default:
    backgroundColor: "{colors.border-default}"
    height: 1px
    width: 100%
  separator-strong:
    backgroundColor: "{colors.border-strong}"
    height: 1px
    width: 100%
  text-strong-slate:
    textColor: "{colors.secondary-strong}"
    typography: "{typography.subtitle1}"
  status-inline-success:
    textColor: "{colors.success}"
    typography: "{typography.body2}"
  status-inline-warning:
    textColor: "{colors.warning}"
    typography: "{typography.body2}"
  status-inline-info:
    textColor: "{colors.info}"
    typography: "{typography.body2}"
  surface-grey-100:
    backgroundColor: "{colors.grey-100}"
    textColor: "{colors.fg-default}"
    typography: "{typography.body2}"
  text-grey-400:
    textColor: "{colors.grey-400}"
    typography: "{typography.body2}"
  surface-grey-200:
    backgroundColor: "{colors.grey-200}"
    textColor: "{colors.fg-default}"
    typography: "{typography.body2}"
  border-visual-grey-300:
    backgroundColor: "{colors.grey-300}"
    height: 1px
    width: 100%
  brand-mark-blue:
    textColor: "{colors.reform-blue}"
    typography: "{typography.body2}"
  brand-mark-green:
    textColor: "{colors.reform-green}"
    typography: "{typography.body2}"
  brand-mark-orange:
    textColor: "{colors.reform-orange}"
    typography: "{typography.body2}"
  brand-mark-purple:
    textColor: "{colors.reform-purple}"
    typography: "{typography.body2}"
  brand-mark-red:
    textColor: "{colors.reform-red}"
    typography: "{typography.body2}"
