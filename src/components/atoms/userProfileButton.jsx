import React from 'react';
import { CircleUser } from 'lucide-react';
import CircleButton from './buttons/circleButton';

const UserProfileButton = ({ user }) => {

    return (
        <CircleButton className={ `bg-[url(${user.photo})]` }>{ !user.photo && <CircleUser size={20} strokeWidth={3} className='text-primary-text'/>}</CircleButton>
    )
};
export default UserProfileButton