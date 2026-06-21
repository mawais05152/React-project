import './Header.css';

function Header({headerinfo,children}) {
    console.log(headerinfo);
    return(
        <div className='header'>
            {children}
            <div>Welcome to Header {headerinfo.email} | {headerinfo.phone}</div>
        <div>Welcome to Header</div>
        <div>Welcome to Header</div>
        </div>

    )
}
export  {Header};