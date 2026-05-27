import image1 from "../assets/Images/image1.jpg";
import image2 from "../assets/Images/image2.jpg";
import image3 from "../assets/Images/image3.jpg";
import image4 from "../assets/Images/image4.jpg";
import image5 from "../assets/Images/image5.jpg";
import image6 from "../assets/Images/image6.jpg";
import image7 from "../assets/Images/image7.jpg";
import image8 from "../assets/Images/image8.jpg";
import image9 from "../assets/Images/image9.jpg";
import image10 from "../assets/Images/image10.jpg";

import song1 from "../assets/songs/ngaymainguoitalaychong.mp3";
import song2 from "../assets/songs/yeunhungayyeucuoi.mp3";
import song3 from "../assets/songs/quakhuconlaigi.mp3";
import song4 from "../assets/songs/lunglo.mp3";
import song5 from "../assets/songs/roibo.mp3";
import song6 from "../assets/songs/chanai.mp3";
import song7 from "../assets/songs/duaemtimdonghoavang.mp3";
import song8 from "../assets/songs/kiepnaocoyeunhau.mp3";
import song9 from "../assets/songs/anhchuathuongemdenvaydau.mp3";
import song10 from "../assets/songs/buocquamuacodon.mp3";

const musicAPI = [
  {
    id: 1,
    songName: "NGÀY MAI NGƯỜI TA LẤY CHỒNG",
    songArtist: "VOI BẢN ĐÔN",
    songSrc: song1,
    songAvatar: image1,

    lyrics: [
      { time: 0, text: "Ai tìm ai trên phố vắng" },
      { time: 4, text: "Ngược lối cơn mưa chiều giăng giăng" },
      { time: 8, text: "Ai tìm ai dưới trăng" },
      { time: 12, text: "Nghiêng bóng ngõ dài vằng vặc" },

      { time: 16, text: "Ai đặt tên cho ký ức" },
      { time: 20, text: "Là nỗi đau của ngày hôm qua" },
      { time: 24, text: "Ai đặt tên chúng ta là người lạ" },

      { time: 30, text: "Có phải đêm qua thức trắng" },
      { time: 34, text: "Để gấp con tim làm hai ngăn" },
      { time: 38, text: "Ngăn phải ôm nỗi đau" },
      { time: 42, text: "Còn ngăn trái chứa hạt nhiệm màu" },
      { time: 47, text: "Kịp sáng mang đến làm quà cô dâu" },
      { time: 52, text: "Sợ mai kia sương phai hoa úa áo nhàu" },
      { time: 58, text: "Anh đợi em, anh chọn ngăn nỗi đau" },

      { time: 64, text: "Ngày hôm ấy em đi trong mưa" },
      { time: 69, text: "Thế nhưng lại quên tim không khóa cửa" },
      { time: 74, text: "Để cho mưa lân la hỏi thăm" },
      { time: 79, text: "Lẻn vào trộm đi khế ước trăm năm" },

      { time: 85, text: "Ngày em đi theo cơn mưa ngâu" },
      { time: 90, text: "Bầy chim lạc cánh khóc hoảng tìm nhau" },
      { time: 95, text: "Ai đong ai đếm hết bao giọt sầu" },

      { time: 101, text: "Hỏi mùa thu đang ru miên man" },
      { time: 106, text: "Mỗi năm mùa rơi bao chiếc lá vàng" },
      { time: 111, text: "Liệu có biết ở nơi nào không" },
      { time: 116, text: "Có lá nào trông như lá diêu bông" },

      { time: 122, text: "Hỡi diêu bông ơi hỡi diêu bông" },
      { time: 127, text: "Bình minh chưa hé tôi phải tìm xong" },
      { time: 133, text: "Vì mai người ta đã đi lấy chồng" },

      // Repeat đoạn 2

      { time: 140, text: "Có phải đêm qua thức trắng" },
      { time: 144, text: "Để gấp con tim làm hai ngăn" },
      { time: 148, text: "Ngăn phải ôm nỗi đau" },
      { time: 152, text: "Còn ngăn trái chứa hạt nhiệm màu" },
      { time: 157, text: "Kịp sáng mang đến làm quà cô dâu" },
      { time: 162, text: "Sợ mai kia sương phai hoa úa áo nhàu" },
      { time: 168, text: "Anh đợi em, anh chọn ngăn nỗi đau" },

      { time: 174, text: "Ngày hôm ấy em đi trong mưa" },
      { time: 179, text: "Thế nhưng lại quên tim không khóa cửa" },
      { time: 184, text: "Để cho mưa lân la hỏi thăm" },
      { time: 189, text: "Lẻn vào trộm đi khế ước trăm năm" },

      { time: 195, text: "Ngày em đi theo cơn mưa ngâu" },
      { time: 200, text: "Bầy chim lạc cánh khóc hoảng tìm nhau" },
      { time: 205, text: "Ai đong ai đếm hết bao giọt sầu" },

      { time: 211, text: "Hỏi mùa thu đang ru miên man" },
      { time: 216, text: "Mỗi năm mùa rơi bao chiếc lá vàng" },
      { time: 221, text: "Liệu có biết ở nơi nào không" },
      { time: 226, text: "Có lá nào trông như lá diêu bông" },

      { time: 232, text: "Hỡi diêu bông ơi hỡi diêu bông" },
      { time: 237, text: "Bình minh chưa hé tôi phải tìm xong" },
      { time: 243, text: "Vì mai người ta đã đi lấy chồng" },

      // Outro

      { time: 250, text: "Ngày hôm ấy em đi trong mưa" },
      { time: 255, text: "Thế nhưng lại quên tim không khóa cửa" },
      { time: 260, text: "Để cho mưa lân la hỏi thăm" },
      { time: 265, text: "Lẻn vào trộm đi khế ước trăm năm" },

      { time: 271, text: "Ngày em đi theo cơn mưa ngâu" },
      { time: 276, text: "Bầy chim lạc cánh khóc hoảng tìm nhau" },
      { time: 281, text: "Ai đong ai đếm hết bao giọt sầu" },

      { time: 287, text: "Hỏi mùa thu đang ru miên man" },
      { time: 292, text: "Mỗi năm mùa rơi bao chiếc lá vàng" },
      { time: 297, text: "Liệu có biết ở nơi nào không" },
      { time: 302, text: "Có lá nào trông như lá diêu bông" },

      { time: 308, text: "Hỡi diêu bông ơi hỡi diêu bông" },
      { time: 313, text: "Bình minh chưa hé tôi phải tìm xong" },
      { time: 319, text: "Vì mai người ta đã đi lấy chồng" },
      { time: 326, text: "Vì mai người ta đã đi lấy chồng" },
    ],
  },
  {
    id: 2,
    songName: "YÊU NHƯ NGÀY YÊU CUỐI",
    songArtist: "CÚN TÓC LÔ",
    songSrc: song2,
    songAvatar: image2,
  },
  {
    id: 3,
    songName: "QUÁ KHỨ CÒN LẠI GÌ",
    songArtist: "HIPPO HAPPY",
    songSrc: song3,
    songAvatar: image3,
  },
  {
    id: 4,
    songName: "LỬNG LƠ",
    songArtist: "SỨA THỦY TINH",
    songSrc: song4,
    songAvatar: image4,
  },
  {
    id: 5,
    songName: "RỜI BỎ",
    songArtist: "VOI BẢN ĐÔN",
    songSrc: song5,
    songAvatar: image5,
  },
  {
    id: 6,
    songName: "CHÂN ÁI",
    songArtist: "O SEN",
    songSrc: song6,
    songAvatar: image6,
  },
  {
    id: 7,
    songName: "ĐƯA EM TÌM ĐỘNG HOA VÀNG",
    songArtist: "CÚ TÂY BẮC",
    songSrc: song7,
    songAvatar: image7,
  },
  {
    id: 8,
    songName: "KIẾP NÀO CÓ YÊU NHAU",
    songArtist: "PHƯỢNG HOÀNG LỬA",
    songSrc: song8,
    songAvatar: image8,
  },
  {
    id: 9,
    songName: "ANH CHƯA THƯƠNG EM ĐẾN VẬY ĐÂU",
    songArtist: "LADY MÂY",
    songSrc: song9,
    songAvatar: image9,
  },
  {
    id: 10,
    songName: "BƯỚC QUA MÙA CÔ ĐƠN",
    songArtist: "BÁO MẮT BIẾC",
    songSrc: song10,
    songAvatar: image10,
  },
];

export default musicAPI;
