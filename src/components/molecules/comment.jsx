import { memo } from "react";
import CommentLoveButton from "../atoms/buttons/commentLoveButton";
import CommentMenu from "../atoms/commentMenu";
import { useGetUserPublicDataByIdQuery } from "../../state/server/user";
import { useOutletContext } from "react-router";
import { CircleUser, Timer } from "lucide-react";
import { secondsToData } from "../../utils/date";



function Comment({ id, data, product }) {

  const { isSuccess: userDataSuccess, isError: userDataError, isLoading: userDataLoading, data: commentOwner } = useGetUserPublicDataByIdQuery({ id: data.uid });

  const { user } = useOutletContext();
  
  return (
    userDataSuccess && commentOwner && (
      <article className={"relative top-0 w-[100%] hover:bg-muted-opacity rounded-2xl sm:px-8 py-2 md:py-5 h-fit flex " } >
        { commentOwner.photo ?
          <img src={ commentOwner.photo } alt={ commentOwner.name } className=" mx-3 object-cover rounded-full w-[30px] h-[30px] md:w-[50px] md:h-[50px]" />
          :
          <CircleUser className="mx-3 md:size-[50px] size-[30px]" />
          }
        <section className="flex-1 text-[14px]">
          <h2 className="text-[14px] flex flex-row">{ commentOwner.name }</h2>{/*//$time date */}
          <p className="text-[14px] sm:text-[16px]">
            {data.text}
          </p>
          <section className="text-[12px] mx-2 flex items-center gap-x-1"> <Timer size={ 15 } /> { data.date === "now" ? "now" : secondsToData(data.date).dateTime }</section>
          <section className=" w-full flex justify-end items-center gap-1 pr-[10px] text-primary-text " >
            <CommentLoveButton id={id} user={user.id} product={product} count={data.loved} />
            <CommentMenu id={ id } user={ user.id } product={ product } comment={ data } />
          </section>
        </section>
      </article>
    )
  )
}


export default memo(Comment);