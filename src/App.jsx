import React, { useState } from "react";

const App = () => {
  const [clearText, setClearText] = useState(true);

  return (
    <>
      <section className="absolute border-2 border-blue-600 rounded p-9">
        <h2 className="text-center my-3 font-bold  text-2xl text-blue-600">
          {" "}
          TOGGLE TEXT VISIBILITY{" "}
        </h2>
        <div>
          <label htmlFor="button">
            Toggle button:
            <button
              onClick={() => setClearText(!clearText)}
              className="border-solid border- border-1 bg-blue-600 hover:bg-blue-700 ml-2 rounded px-2 text-2xl text-white cursor-pointer"
            >
              {clearText ? 'Clear content' : 'View content'}
            </button>
          </label>
        </div>
        <div className="text-2xl my-3 text-center">
          {clearText ? '"Hello, I am visible!"' : ""}
        </div>
      </section>
    </>
  );
};

export default App;
