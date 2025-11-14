export const SubmitButton = () => {
  return (
    <div className="absolute box-border caret-transparent flex justify-end mt-auto right-3 bottom-3">
      <button
        type="submit"
        aria-label="Send prompt to ChatGPT"
        className="relative text-black/40 bg-black/0 caret-transparent block h-9 text-center w-9 p-0 rounded-full"
      >
        <img
          src="https://c.animaapp.com/mhyuv0lmvpUrOo/assets/icon-11.svg"
          alt="Icon"
          className="box-border caret-transparent h-9 w-9"
        />
      </button>
    </div>
  );
};
