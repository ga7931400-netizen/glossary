const lessons = [

{
title:"وكالة السفر",
keywords:["وكالة","وكالة السفر"],
topic:"الموضوع الأول",
location:"2.2 - مفهوم الوكالة"
},

{
title:"منظم الرحلات",
keywords:["منظم","رحلات","منظم الرحلات"],
topic:"الموضوع الأول",
location:"2.3 - منظم الرحلات"
},

{
title:"الباقة السياحية",
keywords:["باقة","الباقة","الباقة السياحية"],
topic:"الموضوع الأول",
location:"2.4 - الباقة السياحية"
},

{
title:"أنواع السياحة",
keywords:["سياحة","أنواع السياحة"],
topic:"الموضوع الأول",
location:"2.5 - أنواع السياحة"
},

{
title:"أثر وكالات السفر في الاقتصاد العالمي",
keywords:["اقتصاد","أثر","العالمي","وكالات السفر"],
topic:"الموضوع الثاني",
location:"3.1 - أثر وكالات السفر في الاقتصاد العالمي"
},

{
title:"كيف تساهم وكالات السفر في تنشيط الاقتصاد العالمي",
keywords:["تساهم","تنشيط","اقتصاد","وكالات السفر"],
topic:"الموضوع الثاني",
location:"3.2 - كيف تساهم وكالات السفر في تنشيط الاقتصاد العالمي"
}

];

const input = document.getElementById("searchInput");
const results = document.getElementById("results");

input.addEventListener("keyup", search);

function search() {

    const value = input.value.trim().toLowerCase();

    results.innerHTML = "";

    if (value === "") {
        return;
    }

    const filtered = lessons.filter(item =>

        item.title.toLowerCase().includes(value) ||

        item.keywords.some(k => k.toLowerCase().includes(value))

    );

    if (filtered.length === 0) {

        results.innerHTML = `
        <div class="noResult">
        ❌ لم يتم العثور على نتائج
        </div>
        `;

        return;
    }

    filtered.forEach(item => {

        const card = document.createElement("div");

        card.className = "result";

        card.innerHTML = `
            <h3>📖 ${item.title}</h3>

            <p><strong>📚 يوجد في:</strong> ${item.topic}</p>

            <p><strong>📄 الموقع:</strong> ${item.location}</p>

            <p class="note">
            💡 أغلق نافذة البحث ثم انتقل إلى هذا العنصر من قائمة محتويات الوحدة.
            </p>
        `;

        card.onclick = function () {

            alert(
`${item.title}

📚 ${item.topic}

📄 ${item.location}

أغلق نافذة البحث ثم انتقل إليه من قائمة محتويات الوحدة.`
            );

        };

        results.appendChild(card);

    });

}