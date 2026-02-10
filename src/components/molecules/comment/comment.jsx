import { memo } from "react";
import CommentLoveButton from "../../atoms/buttons/commentLoveButton";
import CommentMenu from "./commentMenu";
import { useGetUserByIdQuery } from "../../../state/server/user";
import { useOutletContext } from "react-router";
import { CircleUser, User } from "lucide-react";



function Comment({ id, data, product }) {

    const { isSuccess: userDataSuccess, isError: userDataError, isLoading: userDataLoading, data: commentOwner } = useGetUserByIdQuery({ id: data.uid });

    const { user } = useOutletContext();

    return (
      userDataSuccess && commentOwner && (
        <article className=" flex relative top-0 w-[100%] hover:bg-muted-opacity rounded-2xl sm:px-8 py-5 " >
          { commentOwner.photo ?
            <img src={ commentOwner.photo } alt={ commentOwner.name } className=" mx-3 object-cover rounded-full w-[50px] h-[50px]" />
            :
            <CircleUser size={ 30 } className="mx-3" />
           }
          <section className="flex-1 text-[14px]">
            <h6>{commentOwner.name}</h6>
            <p className="text-[14px] sm:text-[16px]">
              {data.text}
            </p>
            <section className=" w-full flex justify-end items-center pr-[10px] text-primary-text " >
              <CommentLoveButton id={id} user={user.id} product={product} count={data.loved} />
              <CommentMenu id={id} user={user.id} product={product} comment={data} />
            </section>
          </section>
        </article>
    )
  )
}


export default memo(Comment);