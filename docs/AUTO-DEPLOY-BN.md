# স্বয়ংক্রিয় সিঙ্ক ও ডিপ্লয় গাইড (শুধু ব্রাউজারে)

**লক্ষ্য:** আপনি (Al Amin) নিজের রিপোতে `main` ব্রাঞ্চে কোড পুশ করবেন। সঙ্গে সঙ্গে কোডটা ড. নূরুল্লাহ সাহেবের GitHub রিপোতে কপি হবে। ওনার রিপো থেকে ওনার Hostinger অ্যাকাউন্ট নিজে থেকেই নতুন করে ডিপ্লয় করবে, আর ওনার ডোমেইনে আপডেট হওয়া সাইট দেখা যাবে।

সব ধাপ ব্রাউজারেই হয়। কম্পিউটারে কোনো কমান্ড বা PowerShell চালাতে হবে না।

```
আপনার রিপো (alaminbd7598/drmdnurullah)
        │  push to main
        ▼
GitHub Actions: "Mirror to client repo"
        │  ওনার access token দিয়ে কপি
        ▼
ওনার রিপো (যেমন drnurullah/drmdnurullah)
        │  Hostinger auto-deploy
        ▼
ওনার ডোমেইন (যেমন drnurullah.com)
```

কাজটা `.github/workflows/mirror-to-client.yml` ফাইল করে। Secret না দেওয়া পর্যন্ত এটা কিছু না করে বাদ দেয়, কোনো এরর দেখায় না।

---

## ধাপ ১: ওনার GitHub অ্যাকাউন্ট ও খালি রিপো

1. https://github.com/signup এ ওনার নিজের ইমেইল দিয়ে অ্যাকাউন্ট খুলুন (আগে থেকে থাকলে সেটাই)।
2. ওনার অ্যাকাউন্টে লগইন করে ওপরে ডানে **+** → **New repository**।
   - নাম: যেমন `drmdnurullah`
   - **Private** রাখতে পারেন।
   - README, .gitignore, license কিছুই যোগ করবেন না। রিপো একদম খালি থাকবে।
3. **Create repository** চাপুন। রিপোর পুরো নাম লিখে রাখুন, যেমন `drnurullah/drmdnurullah`। এটাই হবে `TARGET_REPO`।

## ধাপ ২: ওনার অ্যাকাউন্টে Access Token তৈরি

**ওনার** GitHub অ্যাকাউন্টে লগইন থাকা অবস্থায়:

1. ওপরে ডানে প্রোফাইল ছবি → **Settings**।
2. বাঁ পাশের মেনুর একদম নিচে **Developer settings**।
3. **Personal access tokens** → **Fine-grained tokens** → **Generate new token**।
4. পূরণ করুন:
   - **Token name:** `Website mirror from Al Amin`
   - **Expiration:** **1 year** (৩৬৬ দিন) বেছে নিন। নিরাপত্তার জন্য এটাই ভালো। মেয়াদ শেষে নবায়ন করতে হবে (নিচে ধাপ ৮)।
   - **Resource owner:** ওনার নিজের অ্যাকাউন্ট।
   - **Repository access:** **Only select repositories** → শুধু ধাপ ১-এর রিপোটা বেছে নিন।
   - **Permissions** → **Repository permissions** অংশে দুটো জিনিস বদলান:
     - **Contents:** `Read and write`
     - **Workflows:** `Read and write` (কোডের সঙ্গে `.github/workflows` ফোল্ডারও কপি হয়, তাই এটা লাগবে)
     - (Metadata: Read-only নিজে থেকেই যোগ হবে, ওটা থাকুক।)
5. **Generate token** চাপুন। `github_pat_...` দিয়ে শুরু হওয়া টোকেনটা কপি করুন।
   এই টোকেন একবারই দেখায়। পেজ বন্ধ করার আগে ধাপ ৩-এ বসিয়ে দিন। কাউকে পাঠাবেন না, কোথাও লিখে রাখবেন না।

## ধাপ ৩: আপনার রিপোতে দুটো Secret

এবার **আপনার** অ্যাকাউন্টে (alaminbd7598):

1. https://github.com/alaminbd7598/drmdnurullah → **Settings** → **Secrets and variables** → **Actions** → **New repository secret**।
2. প্রথম Secret:
   - Name: `TARGET_REPO`
   - Secret: ওনার রিপোর নাম, যেমন `drnurullah/drmdnurullah` (শুধু owner/name, পুরো লিংক নয়)
3. দ্বিতীয় Secret:
   - Name: `TARGET_TOKEN`
   - Secret: ধাপ ২-এর টোকেন (`github_pat_...`)
4. **Add secret** চাপুন।

## ধাপ ৪: সিঙ্ক পরীক্ষা

1. আপনার রিপো → **Actions** ট্যাব → বাঁ পাশে **Mirror to client repo** → **Run workflow** → **Run workflow**।
2. কিছুক্ষণ পর সবুজ টিক এলে ওনার রিপো খুলে দেখুন সব ফাইল চলে এসেছে কিনা।
3. লাল ক্রস এলে রানটা খুলে এরর পড়ুন। সাধারণ কারণ: টোকেনে `Contents` বা `Workflows` "Read and write" দেওয়া হয়নি, ভুল রিপো বাছাই, বা `TARGET_REPO`-এ বানান ভুল।
4. এরপর থেকে আপনি `main`-এ যা পুশ করবেন (GitHub ওয়েবসাইটে ফাইল এডিট করে **Commit changes** চাপলেও), তা নিজে থেকেই ওনার রিপোতে যাবে।

## ধাপ ৫: ওনার Hostinger-এ ডিপ্লয় (auto-deploy চালু)

ওনার নিজের Hostinger অ্যাকাউন্টে লগইন করে:

1. hPanel → **Websites** → **Add website** → **Node.js app**।
2. **GitHub** থেকে ডিপ্লয় বেছে নিন, ওনার GitHub অ্যাকাউন্ট কানেক্ট করুন, ওনার রিপো আর `main` ব্রাঞ্চ বেছে নিন।
3. Build settings:
   - Framework: **Next.js**
   - Node version: **22**
   - Build command: `npm run build`
   - Output directory: `.next`
4. নতুন push হলে নিজে থেকে redeploy হওয়ার (auto-deploy) অপশন চালু আছে কিনা দেখে নিন।
5. ডাটাবেস লাগলে (অ্যাডমিন প্যানেলের সময়): hPanel → **Databases** → **MySQL Databases** থেকে ডাটাবেস বানিয়ে অ্যাপের Environment variables-এ `DATABASE_URL` যোগ করুন (ফরম্যাট `.env.example`-এ)।

## ধাপ ৬: ওনার ডোমেইন যুক্ত করা

- **ডোমেইন Hostinger থেকে কেনা হলে:** hPanel-এ ডোমেইনটা এই Node.js অ্যাপের সঙ্গে যুক্ত করে দিন।
- **ডোমেইন অন্য কোথাও কেনা হলে:** hPanel ওয়েবসাইটের **Domain** অংশে যে nameserver বা DNS রেকর্ড দেখাবে, সেটা ডোমেইন যেখান থেকে কেনা (যেমন Namecheap) সেখানে বসান। সাধারণত Hostinger-এর nameserver হলো `ns1.dns-parking.com` ও `ns2.dns-parking.com`, তবে hPanel যা দেখায় সেটাই ব্যবহার করুন।
- DNS ছড়াতে কয়েক ঘণ্টা (সর্বোচ্চ ২৪–৪৮ ঘণ্টা) লাগতে পারে। এরপর hPanel থেকে ফ্রি SSL (https) চালু করুন।

## ধাপ ৭: কাজ শেষে নিরাপত্তা

- টোকেনটা কোথাও কপি করে রাখা থাকলে মুছে দিন। এটা শুধু আপনার রিপোর Secret-এ থাকবে।
- Secret একবার সেভ হলে GitHub আর কাউকে (আপনাকেও) সেটা দেখায় না।

## ধাপ ৮: টোকেনের মেয়াদ ও নবায়ন

- মেয়াদ শেষ হওয়ার প্রায় এক সপ্তাহ আগে GitHub ওনার ইমেইলে সতর্কবার্তা পাঠায়। মেয়াদ শেষ হলে সিঙ্ক বন্ধ হয়ে যাবে: Actions-এ লাল ক্রস দেখাবে, আর ওনার সাইট আপডেট হবে না (পুরোনোটা চলতে থাকবে)।
- **নবায়ন (ব্রাউজারে):**
  1. ওনার অ্যাকাউন্টে **Settings** → **Developer settings** → **Personal access tokens** → **Fine-grained tokens** → টোকেনটার নামে ক্লিক।
  2. **Regenerate token** চাপুন, নতুন মেয়াদ (1 year) দিন, আবার কপি করুন।
  3. আপনার রিপো → **Settings** → **Secrets and variables** → **Actions** → `TARGET_TOKEN`-এর পাশে ✏️ (Update) → নতুন টোকেন বসিয়ে **Update secret**।
  4. Actions থেকে **Mirror to client repo** একবার চালিয়ে দেখুন।
- ক্যালেন্ডারে মেয়াদের তারিখের দুই সপ্তাহ আগে একটা রিমাইন্ডার রেখে দিন।

---

## জরুরি কথা

- **ওনার রিপোতে সরাসরি কিছু বদলাবেন না।** প্রতিটা সিঙ্ক আপনার রিপোর `main` দিয়ে ওনার `main` পুরোপুরি বদলে দেয়, তাই ওখানে আলাদা পরিবর্তন মুছে যাবে।
- সিঙ্ক বন্ধ করতে চাইলে আপনার রিপো থেকে `TARGET_TOKEN` Secret মুছে দিন, বা ওনার অ্যাকাউন্ট থেকে টোকেনটা **Delete** করুন।
- আপনার নিজের Hostinger-এর টেস্ট সাইটও চালু রাখতে পারেন। একই কোড দুই জায়গায় ডিপ্লয় হবে।
- (বিকল্প, যাঁরা কমান্ড চালাতে পারেন: টোকেনের বদলে SSH Deploy Key ও `TARGET_DEPLOY_KEY` Secret দিয়েও workflow কাজ করে।)
