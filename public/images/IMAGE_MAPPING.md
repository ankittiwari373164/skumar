# Image placement guide

Download these files from skumar.co.in and place them at the exact paths below
(inside this `public/images/` folder). The code already points to these paths —
just drop the files in and rebuild.

| Place this file at...                         | Download from skumar.co.in (source page)                                  |
|------------------------------------------------|------------------------------------------------------------------------------|
| public/images/book-main.png                     | Home page — book cover image (book_main.png)                                |
| public/images/portrait.jpeg                     | About page — coach portrait ("Sanjeev Coach 3.jpeg")                        |
| public/images/news/news-1.jpeg                  | Home page — news thumbnail 1 (news-thumbnail-2.jpeg)                        |
| public/images/news/news-2.jpeg                  | Home page — news thumbnail 2 (news-thumbnail-9.jpeg)                        |
| public/images/news/news-3.jpeg                  | Home page — news thumbnail 3 (news-thumbnail-10.jpeg)                       |
| public/images/result/result-1.jpeg              | Wellness page — result photo ("coach-sanjeev-1.jpeg")                       |
| public/images/result/result-2.jpeg              | Wellness page — result photo ("coach-sanjeev2.jpeg")                        |
| public/images/gallery/gallery-1.jpg             | Photo Gallery — "Honour & Award.jpg"                                        |
| public/images/gallery/gallery-2.jpg             | Photo Gallery — "Honour & Award 2.jpg"                                      |
| public/images/gallery/gallery-3.jpg             | Photo Gallery — "Genius.jpg"                                                |
| public/images/gallery/gallery-4.jpg             | Photo Gallery — "Sanjeev Kumar at Jagran Genius Award 2024.jpg"             |
| public/images/gallery/gallery-5.jpg             | Photo Gallery — "Genius Award 2024 Sanjeev Kumar Motivational Speaker1.jpg" |
| public/images/gallery/gallery-6.jpg             | Photo Gallery — "11.jpg"                                                    |
| public/images/gallery/gallery-7.jpg             | Photo Gallery — "6.jpg"                                                     |
| public/images/gallery/gallery-8.jpg             | Photo Gallery — "Hidustan Pratibha Samman 2024 Sanjeev Kumar.jpg"           |
| public/images/gallery/gallery-9.jpg             | Photo Gallery — "Sanjeev kumar corporate trainer, motivational & public speaker.jpg" |

Notes:
- Filenames were simplified (no spaces/special characters) to avoid path issues
  on Windows and in URLs. Just rename each downloaded file to match the "Place
  this file at" column when you save it.
- gallery-5.jpg is reused as the homepage hero image, and result-1.jpeg is
  reused as the About page secondary image — no extra download needed for those.
- Once all files are in place, delete this README (optional) and run:
    yarn build
