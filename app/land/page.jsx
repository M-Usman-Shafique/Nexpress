import { faComment, faThumbsUp } from "@fortawesome/free-regular-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Image from "next/image";

function Land() {
  return (
    <div className="main-box">
      <div className="img-box">
        <div className="img-dmy">
        <Image
      src="/images/AI.png" 
      width={200}
      height={200}
      // layout="fill" 
      // objectFit="cover" 
      alt="Picture of the author"
    />
        </div>
      </div>
      <div className="content-box">
        <h1 className="text-xl font-bold">Title</h1>
        <p>Date, Author, Category</p>
        <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Labore, eum ab temporibus quos a iste quibusdam eius saepe deserunt dolorum vero corrupti inventore? Alias ratione voluptatibus voluptatem tempore porro earum!</p>
        <div className="icons text-lg ">
      <FontAwesomeIcon icon={faThumbsUp} className="text-white mr-5" />
      <FontAwesomeIcon icon={faComment} className="text-white" />
      </div>
      </div>
    </div>
  );
}

export default Land;
