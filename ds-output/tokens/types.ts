export type ColorScheme = 'light' | 'dark';
export type ProductTheme = 'default' | 'crypto' | 'stocks';

export type SpectrumColor =
  | `${'blue' | 'green' | 'orange' | 'gray' | 'indigo' | 'pink' | 'purple' | 'red' | 'teal' | 'yellow' | 'chartreuse'}${0 | 5 | 10 | 15 | 20 | 30 | 40 | 50 | 60 | 70 | 80 | 90 | 100}`;

export type Spectrum = Record<SpectrumColor, string>;

export type SemanticColor =
  | 'fg' | 'fgMuted' | 'fgInverse' | 'fgPrimary' | 'fgWarning' | 'fgPositive' | 'fgNegative'
  | 'bg' | 'bgAlternate' | 'bgInverse' | 'bgOverlay' | 'bgPrimary' | 'bgPrimaryWash'
  | 'bgSecondary' | 'bgTertiary' | 'bgSecondaryWash' | 'bgNegative' | 'bgNegativeWash'
  | 'bgPositive' | 'bgPositiveWash' | 'bgWarning' | 'bgWarningWash'
  | 'bgLine' | 'bgLineHeavy' | 'bgLineInverse' | 'bgLinePrimary' | 'bgLinePrimarySubtle'
  | 'bgElevation1' | 'bgElevation2'
  | 'accentSubtleBlue' | 'accentBoldBlue' | 'accentSubtleGreen' | 'accentBoldGreen'
  | 'accentSubtlePurple' | 'accentBoldPurple' | 'accentSubtleYellow' | 'accentBoldYellow'
  | 'accentSubtleRed' | 'accentBoldRed' | 'accentSubtleGray' | 'accentBoldGray'
  | 'transparent'
  | 'assetPositive' | 'assetNegative' | 'chartLine' | 'chartFill'
  | 'walletBg' | 'stakingBg' | 'marketOpen' | 'marketClosed' | 'dividendBg';

export type ColorPalette = Partial<Record<SemanticColor, string>>;

export type SpaceKey = '0' | '0.25' | '0.5' | '0.75' | '1' | '1.5' | '2' | '3' | '4' | '5' | '6' | '7' | '8' | '9' | '10';
export type BorderRadiusKey = '0' | '100' | '200' | '300' | '400' | '500' | '600' | '700' | '800' | '900' | '1000';
export type BorderWidthKey = '0' | '100' | '200' | '300' | '400' | '500';
export type FontScale = 'display1' | 'display2' | 'display3' | 'title1' | 'title2' | 'title3' | 'title4' | 'headline' | 'body' | 'label1' | 'label2' | 'caption' | 'legal';
export type ShadowKey = 'elevation1' | 'elevation2';

export interface ThemeConfig {
  id: string;
  productTheme?: ProductTheme;
  lightSpectrum: Spectrum;
  darkSpectrum: Spectrum;
  lightColor: ColorPalette;
  darkColor: ColorPalette;
  space: Record<SpaceKey, number>;
  borderWidth: Record<BorderWidthKey, number>;
  borderRadius: Record<BorderRadiusKey, number>;
  iconSize: Record<'xs' | 's' | 'm' | 'l', number>;
  avatarSize: Record<'s' | 'm' | 'l' | 'xl' | 'xxl' | 'xxxl', number>;
  controlSize: Record<'checkboxSize' | 'radioSize' | 'switchWidth' | 'switchHeight' | 'switchThumbSize' | 'tileSize', number>;
  fontFamily: Record<FontScale, string>;
  fontFamilyMono: Record<FontScale, string>;
  fontSize: Record<FontScale, string>;
  fontWeight: Record<FontScale, number | string>;
  lineHeight: Record<FontScale, string>;
  textTransform: Record<FontScale, string>;
  shadow: Record<ShadowKey, string>;
}

export interface Theme extends ThemeConfig {
  activeColorScheme: ColorScheme;
  spectrum: Spectrum;
  color: ColorPalette;
}

export interface DesignTokens {
  meta: { source: string; extractedAt: string; method: string; brand: string };
  spectrum: { light: Spectrum; dark: Spectrum };
  colors: { light: ColorPalette; dark: ColorPalette };
  productThemes: {
    crypto: { light: ColorPalette; dark: ColorPalette; accentSpectrum: string; description: string };
    stocks: { light: ColorPalette; dark: ColorPalette; accentSpectrum: string; description: string };
  };
  spacing: Record<SpaceKey, number>;
  borderWidth: Record<BorderWidthKey, number>;
  borderRadius: Record<BorderRadiusKey, number>;
  iconSize: Record<'xs' | 's' | 'm' | 'l', number>;
  avatarSize: Record<'s' | 'm' | 'l' | 'xl' | 'xxl' | 'xxxl', number>;
  controlSize: Record<'checkboxSize' | 'radioSize' | 'switchWidth' | 'switchHeight' | 'switchThumbSize' | 'tileSize', number>;
  typography: {
    fontFamily: { sans: string; mono: string };
    fontSize: Record<FontScale, string>;
    fontWeight: Record<FontScale, number>;
    lineHeight: Record<FontScale, string>;
    textTransform: Record<FontScale, string>;
  };
  shadows: Record<ShadowKey, string>;
  breakpoints: Record<'sm' | 'md' | 'lg' | 'xl' | 'xxl', number>;
  zIndex: Record<'base' | 'dropdown' | 'sticky' | 'modal' | 'toast' | 'tooltip', number>;
}
