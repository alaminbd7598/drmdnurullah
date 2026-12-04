# স্বয়ংক্রিয় সিঙ্ক ও ডিপ্লয় গাইড

**লক্ষ্য:** আপনি (Al Amin) নিজের রিপোতে `main` ব্রাঞ্চে কোড পুশ করবেন। সঙ্গে সঙ্গে কোডটা ড. নূরুল্লাহ সাহেবের GitHub রিপোতে কপি হবে। ওনার রিপো থেকে ওনার Hostinger অ্যাকাউন্ট নিজে থেকেই নতুন করে ডিপ্লয় করবে, আর ওনার ডোমেইনে আপডেট হওয়া সাইট দেখা যাবে।

```
আপনার রিপো (alaminbd7598/drmdnurullah)
        │  push to main
        ▼
GitHub Actions: "Mirror to client repo"
        │  deploy key দিয়ে force-push
        ▼
ওনার রিপো (যেমন drnurullah/drmdnurullah)
        │  Hostinger auto-deploy
        ▼
ওনার ডোমেইন (যেমন drnurullah.com)
```

কাজটা `.github/workflows/mirror-to-client.yml` ফাইল করে। দুটো Secret না দেওয়া পর্যন্ত এটা কিছু না করে বাদ দেয়, কোনো এরর দেখায় না।

---

## ধাপ ১: ওনার GitHub অ্যাকাউন্ট ও খালি রিপো

1. https://github.com/signup এ ওনার নিজের ইমেইল দিয়ে অ্যাকাউন্ট খুলুন (আগে থেকে থাকলে সেটাই)।
2. ওনার অ্যাকাউন্টে লগইন করে **New repository** চাপুন।
   - নাম: যেমন `drmdnurullah`
   - **Private** রাখতে পারেন।
   - README, .gitignore, license কিছুই যোগ করবেন না। রিপো একদম খালি থাকবে।
3. রিপোর পুরো নাম লিখে রাখুন, যেমন `drnurullah/drmdnurullah`। এটাই হবে `TARGET_REPO`।

## ধাপ ২: SSH কী-জোড়া (key pair) তৈরি

নিজের কম্পিউটারে Terminal (Mac/Linux) বা PowerShell (Windows) খুলে চালান:

```
ssh-keygen -t ed25519 -C "drmdnurullah-mirror" -f drmdnurullah_mirror -N ""
```

(Windows PowerShell-এ `-N ""` কাজ না করলে `-N ""` বাদ দিয়ে চালান, আর passphrase চাইলে দুবার Enter চাপুন।)

দুটো ফাইল তৈরি হবে:
- `drmdnurullah_mirror.pub` হলো **public key**, যাবে ওনার রিপোতে।
- `drmdnurullah_mirror` হলো **private key**, যাবে আপনার রিপোর Secret-এ। এটা কাউকে দেবেন না।

## ধাপ ৩: ওনার রিপোতে Deploy Key (write access সহ)

1. ওনার রিপো খুলুন → **Settings** → **Deploy keys** → **Add deploy key**।
2. Title: `Mirror from Al Amin`
3. Key: `drmdnurullah_mirror.pub` ফাইলের পুরো লেখা কপি করে বসান।
4. **Allow write access** অবশ্যই টিক দিন।
5. **Add key** চাপুন।

## ধাপ ৪: আপনার রিপোতে দুটো Secret

1. আপনার রিপো https://github.com/alaminbd7598/drmdnurullah → **Settings** → **Secrets and variables** → **Actions** → **New repository secret**।
2. প্রথম Secret:
   - Name: `TARGET_REPO`
   - Secret: ওনার রিপোর নাম, যেমন `drnurullah/drmdnurullah` (শুধু owner/name, পুরো লিংক নয়)
3. দ্বিতীয় Secret:
   - Name: `TARGET_DEPLOY_KEY`
   - Secret: `drmdnurullah_mirror` (যেটার শেষে `.pub` নেই) ফাইলের পুরো লেখা, `-----BEGIN OPENSSH PRIVATE KEY-----` থেকে `-----END OPENSSH PRIVATE KEY-----` পর্যন্ত।
4. দুটো Secret সেভ হলে কম্পিউটার থেকে দুটো কী-ফাইল মুছে ফেলুন।

## ধাপ ৫: সিঙ্ক পরীক্ষা

1. আপনার রিপো → **Actions** ট্যাব → বাঁ পাশে **Mirror to client repo** → **Run workflow** → **Run workflow**।
2. সবুজ টিক এলে ওনার রিপো খুলে দেখুন সব ফাইল চলে এসেছে কিনা।
3. এরপর থেকে আপনি `main`-এ যা পুশ করবেন, তা নিজে থেকেই ওনার রিপোতে যাবে।

## ধাপ ৬: ওনার Hostinger-এ ডিপ্লয় (auto-deploy চালু)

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

## ধাপ ৭: ওনার ডোমেইন যুক্ত করা

- **ডোমেইন Hostinger থেকে কেনা হলে:** hPanel-এ ডোমেইনটা এই Node.js অ্যাপের সঙ্গে যুক্ত করে দিন।
- **ডোমেইন অন্য কোথাও কেনা হলে:** hPanel ওয়েবসাইটের **Domain** অংশে যে nameserver বা DNS রেকর্ড দেখাবে, সেটা ডোমেইন যেখান থেকে কেনা (যেমন Namecheap) সেখানে বসান। সাধারণত Hostinger-এর nameserver হলো `ns1.dns-parking.com` ও `ns2.dns-parking.com`, তবে hPanel যা দেখায় সেটাই ব্যবহার করুন।
- DNS ছড়াতে কয়েক ঘণ্টা (সর্বোচ্চ ২৪–৪৮ ঘণ্টা) লাগতে পারে। এরপর hPanel থেকে ফ্রি SSL (https) চালু করুন।

---

## জরুরি কথা

- **ওনার রিপোতে সরাসরি কিছু বদলাবেন না।** প্রতিটা সিঙ্ক আপনার রিপোর `main` দিয়ে ওনার `main` পুরোপুরি বদলে দেয় (force-push), তাই ওখানে আলাদা পরিবর্তন মুছে যাবে।
- কী বদলাতে চাইলে নতুন কী-জোড়া বানিয়ে ধাপ ৩ ও ৪ আবার করুন, পুরোনো Deploy key মুছে দিন।
- সিঙ্ক বন্ধ করতে চাইলে আপনার রিপো থেকে `TARGET_DEPLOY_KEY` Secret মুছে দিলেই হবে।
- আপনার নিজের Hostinger-এর টেস্ট সাইটও চালু রাখতে পারেন। একই কোড দুই জায়গায় ডিপ্লয় হবে।
