const LoginForm=()=>
{
    return(
        <>
        <form>
            <h1>Login</h1>
            <label>Enter UserName:</label>
            <input type="text" required></input>
            <label>Enter Password:</label>
            <input type="password" required></input>
        </form>
        </>
    )
}
export default LoginForm;