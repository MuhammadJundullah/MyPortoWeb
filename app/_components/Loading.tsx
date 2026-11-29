import React, { FC } from 'react';

const Loading: FC = () => {
    return (
      <div className="flex flex-col items-center justify-center">
        <span className="loading loading-dots loading-xl text-[#0F3D3E]"></span>
      </div>
    );
}

export default Loading;
