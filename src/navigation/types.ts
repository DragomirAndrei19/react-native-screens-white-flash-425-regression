import type {
  CompositeScreenProps,
  NavigatorScreenParams,
} from '@react-navigation/native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { NativeBottomTabScreenProps } from '@react-navigation/bottom-tabs/unstable';

export type HomeStackParamList = {
  Home: undefined;
  HomeSubscreen1: undefined;
  HomeSubscreen2: undefined;
};

export type ListStackParamList = {
  ListMain: undefined;
};

export type SettingsStackParamList = {
  SettingsMain: undefined;
};

export type TabParamList = {
  HomeTab: NavigatorScreenParams<HomeStackParamList> | undefined;
  ListTab: NavigatorScreenParams<ListStackParamList> | undefined;
  SettingsTab: NavigatorScreenParams<SettingsStackParamList> | undefined;
};

export type RootStackParamList = {
  Login: undefined;
  AuthenticatedTabs: NavigatorScreenParams<TabParamList> | undefined;
  SettingsSubscreen1: undefined;
  SettingsSubscreen2: { mode?: 'setup' | 'verify' } | undefined;
  ListDetail: { title?: string; guid?: string } | undefined;
  ImageViewer: { title?: string; imageUri?: string } | undefined;
};

export type RootStackScreenProps<T extends keyof RootStackParamList> =
  NativeStackScreenProps<RootStackParamList, T>;

export type TabScreenProps<T extends keyof TabParamList> =
  CompositeScreenProps<
    NativeBottomTabScreenProps<TabParamList, T>,
    RootStackScreenProps<keyof RootStackParamList>
  >;

export type HomeStackScreenProps<T extends keyof HomeStackParamList> =
  CompositeScreenProps<
    NativeStackScreenProps<HomeStackParamList, T>,
    CompositeScreenProps<
      NativeBottomTabScreenProps<TabParamList>,
      RootStackScreenProps<keyof RootStackParamList>
    >
  >;

export type ListStackScreenProps<T extends keyof ListStackParamList> =
  CompositeScreenProps<
    NativeStackScreenProps<ListStackParamList, T>,
    CompositeScreenProps<
      NativeBottomTabScreenProps<TabParamList, 'ListTab'>,
      RootStackScreenProps<keyof RootStackParamList>
    >
  >;

export type SettingsStackScreenProps<T extends keyof SettingsStackParamList> =
  CompositeScreenProps<
    NativeStackScreenProps<SettingsStackParamList, T>,
    CompositeScreenProps<
      NativeBottomTabScreenProps<TabParamList, 'SettingsTab'>,
      RootStackScreenProps<keyof RootStackParamList>
    >
  >;

declare global {
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList {}
  }
}
