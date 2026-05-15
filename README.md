# rn-screens-white-flash-repro-425

Minimal reproduction for a white-flash regression in **`react-native-screens`** between **4.24.0** and **4.25.0** on Android.

This repo is the **broken (regressed)** half of the pair — it pins `react-native-screens` to **`4.25.0`** and **does** exhibit the flash.

The working counterpart (same code, `4.24.0`) lives at [react-native-screens-white-flash-424-working](https://github.com/DragomirAndrei19/react-native-screens-white-flash-424-working).

## Symptom

When a screen inside a `native-stack` (which itself sits inside a `bottom-tabs/unstable` tab) is mounted for the first time, the screen content paints **white for one frame** before the actual content appears. Subsequent navigations to the same screen do not flash.

- Platform: **Android** (iOS not tested in this repro)
- Architecture: **New Architecture** (`fabricEnabled`)

## Versions

| Package | Version |
| --- | --- |
| `react-native` | `0.85.3` |
| `react` | `19.2.3` |
| `react-native-screens` | **`4.25.0`** (pinned, no caret) |
| `@react-navigation/native` | `^7.2.4` |
| `@react-navigation/native-stack` | `^7.15.0` |
| `@react-navigation/bottom-tabs` | `^7.16.0` (uses `/unstable` `createNativeBottomTabNavigator`) |
| `react-native-safe-area-context` | `^5.7.0` |

## Nav structure

```
RootStack (native-stack)
├── Login (skipped by default — auth flag starts true)
└── AuthenticatedTabs
    ├── TabNavigator (createNativeBottomTabNavigator from /unstable)
    │   ├── HomeTab     → HomeStack: Home → HomeSubscreen1 → HomeSubscreen2
    │   ├── ListTab     → ListStack: ListMain
    │   └── SettingsTab → SettingsStack: SettingsMain
    └── Secondary root-stack screens:
        SettingsSubscreen1, SettingsSubscreen2, ListDetail, ImageViewer
```

`MainActivity.kt` sets `supportFragmentManager.fragmentFactory = RNScreensFragmentFactory()` in `onCreate` before `super.onCreate`, per the `react-native-screens` README.

## Run

```bash
npm install
npx react-native start
# in another terminal:
npx react-native run-android
```

On launch the app lands on the `ListTab` tab. Tap **HomeTab** or **SettingsTab** for the first time — content paints **white for one frame** before the real content appears. Subsequent navigations to that tab/screen do not flash. Run the [424 working repo](https://github.com/DragomirAndrei19/react-native-screens-white-flash-424-working) with identical steps to confirm the regression is isolated to `react-native-screens@4.25.0`.
