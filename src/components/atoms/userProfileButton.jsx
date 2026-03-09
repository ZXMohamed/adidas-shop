import React from 'react';
import { AlertCircleIcon, CircleUser } from 'lucide-react';
import CircleButton from './buttons/circleButton';
import { useGetUserPublicDataByIdQuery } from '../../state/server/user';
import Spinner from './spinner';

const UserProfileButton = ({ user }) => {

    const { isSuccess: userDataSuccess, isError: userDataError, isLoading: userDataLoading, data: userData } = useGetUserPublicDataByIdQuery({ id: user.id });

    return (
        <CircleButton className="max-[1100px]:w-12 max-[1100px]:h-12">
            { userDataSuccess &&
                (userData?.photo ?
                <img src={ userData.photo } className='rounded-full object-cover w-full h-full'/>
                :
                <CircleUser size={ 20 } strokeWidth={ 3 } className='text-primary-text' />)
            }
            {userDataLoading && <Spinner color='text-primary'/>}
            {userDataError && <AlertCircleIcon/>}
        </CircleButton>
    )
};
export default UserProfileButton