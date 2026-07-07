/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { CanvasContainer } from "./components/CanvasContainer";
import { Presentation } from "./components/Presentation";

export default function App() {
  return (
    <div className="relative w-full min-h-screen bg-black overflow-hidden text-white font-sans">
      {/* 3D Background always visible */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <CanvasContainer />
      </div>

      {/* Foreground Slide Presentation */}
      <div className="relative z-10 w-full h-full">
        <Presentation />
      </div>
    </div>
  );
}
