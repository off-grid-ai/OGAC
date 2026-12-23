// How to take an element full screen on this browser. Pure: the caller passes what the browser reports.
//
// iPhone Safari has NO element Fullscreen API (only <video> can go full screen), so calling
// requestFullscreen there is a silent no-op. Those browsers get 'overlay': the element is pinned over the
// whole viewport with CSS instead. iPad Safari only has the webkit-prefixed API.
export type FullscreenStrategy = 'native' | 'webkit' | 'overlay';

export interface FullscreenSupport {
  fullscreenEnabled?: boolean;
  webkitFullscreenEnabled?: boolean;
  hasRequest: boolean;
  hasWebkitRequest: boolean;
}

export function fullscreenStrategy(s: FullscreenSupport): FullscreenStrategy {
  if (s.fullscreenEnabled && s.hasRequest) return 'native';
  if (s.webkitFullscreenEnabled && s.hasWebkitRequest) return 'webkit';
  return 'overlay';
}
