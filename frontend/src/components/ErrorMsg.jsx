function ErrorMsg({ errMsg }) {
  if (!errMsg) return null;
  return <p className="text-red-500 text-xs font-light">{errMsg}</p>;
}

export default ErrorMsg;
