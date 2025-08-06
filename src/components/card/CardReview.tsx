import type { FC } from "react"
import type { IReview } from "../../types/IReview"
import { FaStar } from "react-icons/fa"

const CardReview:FC<{item:IReview}> = ({item}) => {
  return (
    <div className="w-full max-w-md md:min-h-[400px] bg-white rounded-xl overflow-hidden">
        <figure className="w-full h-[200px]">
            <img src={item.imgSrc} alt={item.name} title={item.name} loading="lazy" className="w-full h-full object-cover object-center" />
        </figure>
        <div className="p-4">
            <div className="space-y-[2px]">
                <h4 className="font-montserrat font-bold text-xl italic text-primary text-center">{item.name}</h4>
                <p className="font-montserrat text-gray-soft text-center text-sm">{item.position}</p>
                <div className="w-full flex justify-center gap-2 text-yellow-300">
                    <FaStar />
                    <FaStar />
                    <FaStar />
                    <FaStar />
                    <FaStar />
                </div>

            </div>

            <p className="font-montserrat text-dark text-sm text-justify mt-4">
                {item.content}
            </p>

        </div>
    </div>
  )
}
export default CardReview