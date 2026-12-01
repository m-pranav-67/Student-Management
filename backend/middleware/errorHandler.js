const errorHandler = (error,req,res,next) => {
  console.log(error.message)
  const statusCode=err.message||500;

  res.status(500).json({message:error.message||"internal server error",success:false})
}

export default errorHandler