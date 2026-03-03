import React, { useCallback, useState } from 'react'
import { UserContext } from './userContext'

function UserProvider({ children }) {

    const [user, setUser] = useState({});

    const updateUser = useCallback((data) => {
        setUser({
            id : data?.id,
            email : data?.email,
            isEmailVerified : data?.isEmailVerified
        })
    },[]);

    return (
        <UserContext.Provider value={{ user, updateUser }}>
            {children}
        </UserContext.Provider>
    )
}

export default UserProvider;
