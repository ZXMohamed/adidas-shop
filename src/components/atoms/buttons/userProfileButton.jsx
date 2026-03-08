import React, { memo, useEffect, useState } from 'react';
import { storage } from '../../../config/storageconfig';
import { getDownloadURL, listAll, ref as storageref } from 'firebase/storage';

const UserProfileButton = memo(({ user }) => {

    const [photo, setPhoto] = useState("");

    useEffect(() => {
        //$get from user profile
        const userPhotoRef = storageref(storage, "/customerphoto/" + user.id + "/photo");
        listAll(userPhotoRef).then((userPhoto) => {
            if (userPhoto.items[0]) {
                Promise.all([getDownloadURL(userPhoto.items[0])]).then((url) => {
                    if (url)
                        setPhoto(url);
                })
            }
        })

    }, [user])

    return (
        <button type="button" className='userPhoto' style={ { backgroundImage: "url('" + photo + "')" } /*//use img if no user image use profile icon*/}></button>
    )
});
//<CircleUser size={16} strokeWidth={3} /> profile icon
export default UserProfileButton