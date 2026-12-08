'use client';

import { Component } from 'react';

// Error boundary for optional sections (certifications, brands, news): if its data or rendering
// fails, the section shows `fallback` (nothing by default) and the rest of the page keeps rendering
// (spec: content-data-layer, "Content fetch failure handling").
export class SectionBoundary extends Component {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error) {
    console.error('Section failed to render:', error);
  }

  render() {
    return this.state.failed ? (this.props.fallback ?? null) : this.props.children;
  }
}
