
import requests
from bs4 import BeautifulSoup
import os

urls = [
    "https://lisafurrow.blogspot.com/2012/12/see-you-later.html",
    "https://lisafurrow.blogspot.com/2012/11/the-other-side-of-street.html",
    "https://lisafurrow.blogspot.com/2012/11/true-freedom.html",
    "https://lisafurrow.blogspot.com/2012/10/a-bouquet-of-belief.html",
    "https://lisafurrow.blogspot.com/2012/10/whats-your-pain-level.html",
    "https://lisafurrow.blogspot.com/2012/10/time-management.html",
    "https://lisafurrow.blogspot.com/2012/09/how-great-is-our-god_28.html",
    "https://lisafurrow.blogspot.com/2012/08/mission-impossible_21.html",
    "https://lisafurrow.blogspot.com/2012/08/sheep-ish_18.html",
    "https://lisafurrow.blogspot.com/2012/08/understand.html",
    "https://lisafurrow.blogspot.com/2012/07/in-pit.html",
    "https://lisafurrow.blogspot.com/2012/06/hope-fully.html",
    "https://lisafurrow.blogspot.com/2012/05/this-might-hurt-little.html",
    "https://lisafurrow.blogspot.com/2012/05/help.html",
    "https://lisafurrow.blogspot.com/2012/04/stable.html",
    "https://lisafurrow.blogspot.com/2012/04/just-ask.html",
    "https://lisafurrow.blogspot.com/2012/03/close-call.html",
    "https://lisafurrow.blogspot.com/2012/03/beyond-words.html",
    "https://lisafurrow.blogspot.com/2012/02/dig-in.html",
    "https://lisafurrow.blogspot.com/2012/02/unseen.html",
    "https://lisafurrow.blogspot.com/2012/02/who-am-i.html",
    "https://lisafurrow.blogspot.com/2012/01/whos-talking-now.html",
    "https://lisafurrow.blogspot.com/2012/01/oh-yes-you-can.html",
    "https://lisafurrow.blogspot.com/2012/01/at-home.html",
    "https://lisafurrow.blogspot.com/2012/01/hungry.html",
    "https://lisafurrow.blogspot.com/2012/01/staying-in-your-lane.html",
    "https://lisafurrow.blogspot.com/2012/01/looking-forward.html",
    "https://lisafurrow.blogspot.com/2011/12/how-to-worry.html",
    "https://lisafurrow.blogspot.com/2011/12/now-to-him.html",
    "https://lisafurrow.blogspot.com/2011/12/winter-wonder-land.html",
    "https://lisafurrow.blogspot.com/2011/12/water-water-everywhere.html",
    "https://lisafurrow.blogspot.com/2011/11/weak-or-strong.html",
    "https://lisafurrow.blogspot.com/2011/11/word-of-life.html",
    "https://lisafurrow.blogspot.com/2011/11/unstoppable-love.html",
    "https://lisafurrow.blogspot.com/2011/11/beauty-of-forgiveness.html",
    "https://lisafurrow.blogspot.com/2011/11/comfort-of-kindness.html",
    "https://lisafurrow.blogspot.com/2011/11/casualties-of-war.html",
    "https://lisafurrow.blogspot.com/2011/10/dont-forget.html",
    "https://lisafurrow.blogspot.com/2011/10/wait.html",
    "https://lisafurrow.blogspot.com/2011/10/freedom-of-tossing-it.html",
    "https://lisafurrow.blogspot.com/2011/10/escape-to-reality.html",
    "https://lisafurrow.blogspot.com/2011/10/delays-of-love.html",
    "https://lisafurrow.blogspot.com/2011/10/for-goodness-sake.html",
    "https://lisafurrow.blogspot.com/2011/10/never-alone.html",
    "https://lisafurrow.blogspot.com/2011/10/good-news-from-afar.html",
    "https://lisafurrow.blogspot.com/2011/10/bigger-picture.html",
    "https://lisafurrow.blogspot.com/2011/10/grace.html",
    "https://lisafurrow.blogspot.com/2011/09/too-much.html",
    "https://lisafurrow.blogspot.com/2011/09/best-news.html",
    "https://lisafurrow.blogspot.com/2011/09/rest.html",
    "https://lisafurrow.blogspot.com/2011/09/songs-of-deliverance.html",
    "https://lisafurrow.blogspot.com/2011/09/hold-on-let-go.html",
    "https://lisafurrow.blogspot.com/2011/09/spirit-of-discovery.html",
    "https://lisafurrow.blogspot.com/2011/09/hero-anyone.html",
    "https://lisafurrow.blogspot.com/2011/09/under-his-wings.html",
    "https://lisafurrow.blogspot.com/2011/09/our-amazing-body.html",
    "https://lisafurrow.blogspot.com/2011/09/god-appearing.html"
]

output_dir = 'posts'
if not os.path.exists(output_dir):
    os.makedirs(output_dir)

for url in urls:
    try:
        response = requests.get(url)
        soup = BeautifulSoup(response.content, 'html.parser')

        title = soup.find('h3', class_='post-title').text.strip()
        content = soup.find('div', class_='post-body').text.strip()

        # Sanitize the title to create a valid filename
        filename = "".join([c for c in title if c.isalpha() or c.isdigit() or c.isspace()]).rstrip()
        filepath = os.path.join(output_dir, f"{filename}.txt")

        with open(filepath, 'w') as f:
            f.write(content)

        print(f"Scraped and saved: {title}")

    except Exception as e:
        print(f"Error scraping {url}: {e}")
