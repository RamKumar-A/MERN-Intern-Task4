function OnSuccess({ onSuccess = {}, setOnSuccess }) {
  return (
    <div className="w-[90%] sm:w-3/4 lg:w-2/5 bg-green-800 absolute top-0 left-1/2 -translate-x-1/2 translate-y-5 rounded-md p-1 sm:p-2 border border-green-500">
      <button
        className="bg-white rounded-full p-1 text-[10px] absolute top-1/2 right-2 -translate-y-1/2 cursor-pointer hidden sm:inline-block"
        onClick={() =>
          setOnSuccess((prevState) => ({
            ...prevState,
            isDialogOpen: false,
          }))
        }
      >
        ❌
      </button>
      <p className="text-center py-1 text-white text-wrap">
        Welcome back "{onSuccess.data?.username}", Login Successful
      </p>
    </div>
  );
}

export default OnSuccess;
