// App.js
import React from 'react';
import { StatusBar } from 'react-native';
import Navigation from './Navigation';

export default function App() {
  return (
    <>
      <StatusBar barStyle="light-content" backgroundColor="#1B5E20" />
      <Navigation />
    </>
  );
}
