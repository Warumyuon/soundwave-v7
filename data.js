// Bài hát NCS. Link, thể loại (genre) và tâm trạng (moods) lấy từ trang từng bài trên ncs.io.
const SONGS = [
  { id: 1, title: "As U are", artist: "Whos Fault", genre: "Garage", moods: ["Dark", "Mysterious", "Dreamy", "Floating"],
    yt: "eGpLCxARkTU", sc: "https://soundcloud.com/whosfault/as-u-are", page: "asuare", audio: "asuare.mp3", cover: "asuare.jpg" },
  { id: 2, title: "The Fall", artist: "ROY KNOX, Ellen Louise", genre: "Melodic Dubstep", moods: ["Euphoric", "Heavy", "Epic", "Suspense"],
    yt: "KX-28m2DXYM", sc: "https://soundcloud.com/royknox-sc/the-fall", page: "thefall", audio: "thefall.mp3", cover: "thefall.jpg" },
  { id: 3, title: "Heroes Tonight", artist: "Janji, Johnning", genre: "Melodic House", moods: ["Epic", "Floating", "Euphoric", "Dreamy"],
    yt: "3nQNiWdeH2Q", sc: "", page: "ht", audio: "ht.mp3", cover: "ht.jpg" },
  { id: 4, title: "Feel Good", artist: "Syn Cole", genre: "Future House", moods: ["Happy", "Hopeful", "Floating", "Romantic"],
    yt: "q1ULJ92aldE", sc: "", page: "feelgood", audio: "feelgood.mp3", cover: "feelgood.jpg" },
  { id: 5, title: "Fearless Pt. II", artist: "Lost Sky, Chris Linton", genre: "Trap", moods: ["Mysterious", "Elegant", "Heavy", "Epic"],
    yt: "S19UcWdOA-I", sc: "", page: "fearless2", audio: "fearless2.mp3", cover: "fearless2.jpg" },
  { id: 6, title: "Invisible", artist: "Zeus X Crona, Julius Dreisig", genre: "Trap", moods: ["Happy", "Suspense", "Elegant", "Dreamy"],
    yt: "QglaLzo_aPk", sc: "", page: "invisible", audio: "invisible.mp3", cover: "invisible.jpg" },
  { id: 7, title: "Deep In Paris", artist: "LXNDER", genre: "House", moods: ["Floating", "Dreamy", "Relaxing", "Running"],
    yt: "PG4fzMKXxJU", sc: "", page: "deepinparis", audio: "deepinparis.mp3", cover: "deepinparis.jpg" },
  { id: 8, title: "Cradles", artist: "Sub Urban", genre: "Bass Music", moods: ["Mysterious", "Dark", "Heavy", "Elegant"],
    yt: "Hn4sfC2PbhI", sc: "", page: "cradles", audio: "cradles.mp3", cover: "cradles.jpg" },
  { id: 9, title: "liar", artist: "SAY3AM, CXSMPX", genre: "Electro House", moods: ["Floating", "Dreamy", "Euphoric", "Happy"],
    yt: "5Wxd3wZ2kaw", sc: "https://soundcloud.com/nocopyrightsounds/say3am-cxsmpx-liar-ncs-release", page: "liar", audio: "liar.mp3", cover: "liar.jpg" },
  { id: 10, title: "Mortals (Funk Remix)", artist: "LXNGVX, Warriyo, Laura Brehm", genre: "Brazilian Phonk", moods: ["Dreamy", "Epic", "Heavy", "Floating"],
    yt: "pytdWKT-NV4", sc: "", page: "mortalsfunk", audio: "mortalsfunk.mp3", cover: "mortalsfunk.jpg" },
  { id: 11, title: "why couldn't you stay", artist: "vinter", genre: "Electro House", moods: ["Dreamy", "Floating", "Running", "Peaceful"],
    yt: "W4mhDURYxYc", sc: "https://soundcloud.com/vinter12515/why-couldnt-you-stay", page: "whycouldntyoustay", audio: "whycouldntyoustay.mp3", cover: "whycouldntyoustay.jpg" },
  { id: 12, title: "GIVE ME A SIGN", artist: "tonytonychopper999", genre: "Complextro", moods: ["Epic", "Happy", "Chasing"],
    yt: "cvvkYDU0BmU", sc: "https://soundcloud.com/tonytonychopper999/give-me-a-sign", page: "givemeasign", audio: "givemeasign.mp3", cover: "givemeasign.jpg" }
];

// Gõ tiếng Việt cũng tìm được theo tâm trạng
const VIETNAMESE = { Happy: "vui", Dark: "tối", Epic: "hoành tráng", Dreamy: "mơ mộng", Heavy: "mạnh",
  Mysterious: "bí ẩn", Romantic: "lãng mạn", Hopeful: "hy vọng", Relaxing: "thư giãn", Peaceful: "bình yên", Running: "chạy bộ" };
