import React from 'react';
import { CircleUser } from 'lucide-react';
import CircleButton from './buttons/circleButton';
import { useGetUserByIdQuery } from '../../state/server/user';

const UserProfileButton = ({ user }) => {console.log(user);
    const { isSuccess: userDataSuccess, isError: userDataError, isLoading: userDataLoading, data: commentOwner } = useGetUserByIdQuery({ id: user.id });
    console.log(commentOwner);
    return (
        <CircleButton>
            { commentOwner?.photo && userDataSuccess ?
                <img src={ commentOwner?.photo } className='rounded-2xl object-cover w-full h-full'/>
                :
                <CircleUser size={ 20 } strokeWidth={ 3 } className='text-primary-text' />
            }
        </CircleButton>
    )
};
export default UserProfileButton