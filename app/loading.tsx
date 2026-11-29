import React, { FC } from 'react';

const Loading: FC = () => {
    return (
      <div className="flex h-screen flex-col items-center justify-center bg-[#f1f3f2]">
        <span className="loading loading-dots loading-xl text-[#0F3D3E]"></span>
      </div>
    );
}

export default Loading;
