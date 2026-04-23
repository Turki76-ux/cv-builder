"use client";

import { useMemo, useState } from "react";

type TemplateType = "modern" | "classic" | "minimal" | "sidebar" | "dark";
type LanguageType = "ar" | "en";

export default function Home() {
  const [template, setTemplate] = useState<TemplateType>("modern");
  const [language, setLanguage] = useState<LanguageType>("ar");
  const [accent, setAccent] = useState("#2563eb");

  const [fullName, setFullName] = useState("");
  const [jobTitle, setJobTitle] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("");
  const [summary, setSummary] = useState("");
  const [skills, setSkills] = useState("");
  const [education, setEducation] = useState("");
  const [experience, setExperience] = useState("");
  const [profileImage, setProfileImage] = useState("");

  const isArabic = language === "ar";

  const t = isArabic
    ? {
        appTitle: "CV Builder",
        appDesc: "أنشئ سيرتك الذاتية واختر القالب المناسب",
        language: "اللغة",
        arabic: "العربية",
        english: "English",
        image: "الصورة الشخصية",
        removeImage: "حذف الصورة",
        fullName: "الاسم الكامل",
        jobTitle: "المسمى الوظيفي",
        email: "البريد الإلكتروني",
        phone: "رقم الجوال",
        city: "المدينة",
        summary: "نبذة",
        skills: "المهارات",
        education: "التعليم",
        experience: "الخبرات / المشاريع",
        template: "القالب",
        color: "لون التصميم",
        print: "تحميل / طباعة CV",
        modern: "عصري",
        classic: "كلاسيكي",
        minimal: "بسيط",
        sidebar: "جانبي",
        dark: "داكن",
        fullNamePh: "مثال: تركي هاني",
        jobTitlePh: "مثال: مطور واجهات",
        emailPh: "example@mail.com",
        phonePh: "+9665xxxxxxxx",
        cityPh: "الدمام - السعودية",
        summaryPh: "اكتب نبذة مختصرة عنك",
        skillsPh: "HTML, CSS, JavaScript, React",
        educationPh: "مثال: بكالوريوس تقنية معلومات - جامعة ...",
        experiencePh: "اكتب خبراتك أو مشاريعك",
        defaultName: "الاسم الكامل",
        defaultJob: "المسمى الوظيفي",
        defaultEmail: "example@mail.com",
        defaultPhone: "+9665xxxxxxxx",
        defaultCity: "المدينة - الدولة",
        defaultSummary: "اكتب نبذة مختصرة عنك هنا.",
        defaultSkills: "أضف مهاراتك هنا",
        defaultEducation: "أضف معلومات التعليم هنا.",
        defaultExperience: "أضف خبراتك أو مشاريعك هنا.",
        noImage: "بدون صورة",
      }
    : {
        appTitle: "CV Builder",
        appDesc: "Build your resume and choose the right template",
        language: "Language",
        arabic: "Arabic",
        english: "English",
        image: "Profile Image",
        removeImage: "Remove Image",
        fullName: "Full Name",
        jobTitle: "Job Title",
        email: "Email",
        phone: "Phone Number",
        city: "City",
        summary: "Summary",
        skills: "Skills",
        education: "Education",
        experience: "Experience / Projects",
        template: "Template",
        color: "Theme Color",
        print: "Print / Download CV",
        modern: "Modern",
        classic: "Classic",
        minimal: "Minimal",
        sidebar: "Sidebar",
        dark: "Dark",
        fullNamePh: "Example: Turki Hani",
        jobTitlePh: "Example: Frontend Developer",
        emailPh: "example@mail.com",
        phonePh: "+9665xxxxxxxx",
        cityPh: "Dammam - Saudi Arabia",
        summaryPh: "Write a short summary about yourself",
        skillsPh: "HTML, CSS, JavaScript, React",
        educationPh: "Example: Bachelor of IT - University ...",
        experiencePh: "Write your experience or projects",
        defaultName: "Full Name",
        defaultJob: "Job Title",
        defaultEmail: "example@mail.com",
        defaultPhone: "+9665xxxxxxxx",
        defaultCity: "City - Country",
        defaultSummary: "Write a short summary about yourself here.",
        defaultSkills: "Add your skills here",
        defaultEducation: "Add your education here.",
        defaultExperience: "Add your experience or projects here.",
        noImage: "No Image",
      };

  const skillsList = useMemo(() => {
    return skills
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean);
  }, [skills]);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const imageUrl = URL.createObjectURL(file);
    setProfileImage(imageUrl);
  };

  const clearImage = () => {
    setProfileImage("");
  };

  return (
    <main className="min-h-screen bg-slate-100" dir={isArabic ? "rtl" : "ltr"}>
      <div className="grid min-h-screen grid-cols-1 lg:grid-cols-12">
        <section className="no-print lg:col-span-4 bg-slate-900 text-white p-6 lg:p-8 overflow-y-auto">
          <div className="mb-8">
            <h1 className="text-3xl font-bold">{t.appTitle}</h1>
            <p className="mt-2 text-sm text-slate-300">{t.appDesc}</p>
          </div>

          <div className="space-y-4">
            <FormField label={t.language}>
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value as LanguageType)}
                className={inputClass}
              >
                <option value="ar">{t.arabic}</option>
                <option value="en">{t.english}</option>
              </select>
            </FormField>

            <FormField label={t.image}>
              <div className="space-y-2">
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className={inputClass}
                />
                {profileImage && (
                  <button
                    type="button"
                    onClick={clearImage}
                    className="w-full rounded-lg border border-slate-400 px-3 py-2 text-sm text-white hover:bg-slate-800"
                  >
                    {t.removeImage}
                  </button>
                )}
              </div>
            </FormField>

            <FormField label={t.fullName}>
              <input
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className={inputClass}
                placeholder={t.fullNamePh}
              />
            </FormField>

            <FormField label={t.jobTitle}>
              <input
                value={jobTitle}
                onChange={(e) => setJobTitle(e.target.value)}
                className={inputClass}
                placeholder={t.jobTitlePh}
              />
            </FormField>

            <FormField label={t.email}>
              <input
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={inputClass}
                placeholder={t.emailPh}
              />
            </FormField>

            <FormField label={t.phone}>
              <input
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className={inputClass}
                placeholder={t.phonePh}
              />
            </FormField>

            <FormField label={t.city}>
              <input
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className={inputClass}
                placeholder={t.cityPh}
              />
            </FormField>

            <FormField label={t.summary}>
              <textarea
                value={summary}
                onChange={(e) => setSummary(e.target.value)}
                rows={4}
                className={inputClass}
                placeholder={t.summaryPh}
              />
            </FormField>

            <FormField label={t.skills}>
              <input
                value={skills}
                onChange={(e) => setSkills(e.target.value)}
                className={inputClass}
                placeholder={t.skillsPh}
              />
            </FormField>

            <FormField label={t.education}>
              <textarea
                value={education}
                onChange={(e) => setEducation(e.target.value)}
                rows={3}
                className={inputClass}
                placeholder={t.educationPh}
              />
            </FormField>

            <FormField label={t.experience}>
              <textarea
                value={experience}
                onChange={(e) => setExperience(e.target.value)}
                rows={4}
                className={inputClass}
                placeholder={t.experiencePh}
              />
            </FormField>

            <FormField label={t.template}>
              <select
                value={template}
                onChange={(e) => setTemplate(e.target.value as TemplateType)}
                className={inputClass}
              >
                <option value="modern">{t.modern}</option>
                <option value="classic">{t.classic}</option>
                <option value="minimal">{t.minimal}</option>
                <option value="sidebar">{t.sidebar}</option>
                <option value="dark">{t.dark}</option>
              </select>
            </FormField>

            <FormField label={t.color}>
              <input
                type="color"
                value={accent}
                onChange={(e) => setAccent(e.target.value)}
                className="h-12 w-full rounded-lg border border-slate-300 bg-white p-2"
              />
            </FormField>

            <button
              onClick={() => window.print()}
              className="w-full rounded-lg py-3 font-semibold text-white transition hover:opacity-90"
              style={{ backgroundColor: accent }}
            >
              {t.print}
            </button>
          </div>
        </section>

        <section className="print-section lg:col-span-8 p-6 lg:p-10 flex justify-center items-start">
          <div id="cv-preview" className="w-full max-w-4xl">
            {template === "modern" && (
              <div className="overflow-hidden rounded-2xl bg-white shadow-2xl">
                <div
                  className="p-8 text-white"
                  style={{
                    background: `linear-gradient(135deg, ${accent}, #0f172a)`,
                  }}
                >
                  <div className="mb-6 flex justify-center lg:justify-start">
                    {profileImage ? (
                      <img
                        src={profileImage}
                        alt="Profile"
                        className="h-28 w-28 rounded-full border-4 border-white object-cover"
                      />
                    ) : (
                      <div className="flex h-28 w-28 items-center justify-center rounded-full border-4 border-white/60 bg-white/20 text-sm">
                        {t.noImage}
                      </div>
                    )}
                  </div>

                  <h2 className="text-4xl font-bold">
                    {fullName || t.defaultName}
                  </h2>
                  <p className="mt-2 text-lg">{jobTitle || t.defaultJob}</p>

                  <div className="mt-4 space-y-1 text-sm">
                    <p>{email || t.defaultEmail}</p>
                    <p>{phone || t.defaultPhone}</p>
                    <p>{city || t.defaultCity}</p>
                  </div>
                </div>

                <div className="grid md:grid-cols-3">
                  <div className="p-8 md:col-span-2">
                    <SectionTitle title={t.summary} accent={accent} />
                    <p className="leading-7 text-slate-700">
                      {summary || t.defaultSummary}
                    </p>

                    <SectionTitle title={t.experience} accent={accent} />
                    <p className="whitespace-pre-line leading-7 text-slate-700">
                      {experience || t.defaultExperience}
                    </p>

                    <SectionTitle title={t.education} accent={accent} />
                    <p className="whitespace-pre-line leading-7 text-slate-700">
                      {education || t.defaultEducation}
                    </p>
                  </div>

                  <div className="bg-slate-50 p-8">
                    <SectionTitle title={t.skills} accent={accent} />
                    <div className="flex flex-wrap gap-2">
                      {skillsList.length > 0 ? (
                        skillsList.map((skill, index) => (
                          <span
                            key={index}
                            className="rounded-full px-3 py-1 text-sm text-white"
                            style={{ backgroundColor: accent }}
                          >
                            {skill}
                          </span>
                        ))
                      ) : (
                        <p className="text-slate-500">{t.defaultSkills}</p>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {template === "classic" && (
              <div
                className="rounded-2xl border-t-8 bg-white p-10 shadow-2xl"
                style={{ borderColor: accent }}
              >
                <div className="border-b pb-6 text-center">
                  <div className="mb-4 flex justify-center">
                    {profileImage ? (
                      <img
                        src={profileImage}
                        alt="Profile"
                        className="h-24 w-24 rounded-full border-4 object-cover"
                        style={{ borderColor: accent }}
                      />
                    ) : (
                      <div
                        className="flex h-24 w-24 items-center justify-center rounded-full border-4 text-sm text-slate-500"
                        style={{ borderColor: accent }}
                      >
                        {t.noImage}
                      </div>
                    )}
                  </div>

                  <h2 className="text-4xl font-bold">
                    {fullName || t.defaultName}
                  </h2>
                  <p className="mt-2 text-lg text-slate-700">
                    {jobTitle || t.defaultJob}
                  </p>
                  <p className="mt-3 text-sm text-slate-600">
                    {email || t.defaultEmail} | {phone || t.defaultPhone} |{" "}
                    {city || t.defaultCity}
                  </p>
                </div>

                <div className="mt-8 space-y-8">
                  <div>
                    <SectionTitle title={t.summary} accent={accent} />
                    <p className="leading-7 text-slate-700">
                      {summary || t.defaultSummary}
                    </p>
                  </div>

                  <div>
                    <SectionTitle title={t.education} accent={accent} />
                    <p className="whitespace-pre-line text-slate-700">
                      {education || t.defaultEducation}
                    </p>
                  </div>

                  <div>
                    <SectionTitle title={t.experience} accent={accent} />
                    <p className="whitespace-pre-line text-slate-700">
                      {experience || t.defaultExperience}
                    </p>
                  </div>

                  <div>
                    <SectionTitle title={t.skills} accent={accent} />
                    {skillsList.length > 0 ? (
                      <ul className="space-y-1 text-slate-700">
                        {skillsList.map((skill, index) => (
                          <li key={index}>• {skill}</li>
                        ))}
                      </ul>
                    ) : (
                      <p className="text-slate-500">{t.defaultSkills}</p>
                    )}
                  </div>
                </div>
              </div>
            )}

            {template === "minimal" && (
              <div className="rounded-2xl bg-white p-10 shadow-2xl">
                <div className="flex items-start justify-between gap-6 border-b pb-6">
                  <div className="flex items-start gap-4">
                    {profileImage ? (
                      <img
                        src={profileImage}
                        alt="Profile"
                        className="h-20 w-20 rounded-full object-cover"
                      />
                    ) : (
                      <div className="flex h-20 w-20 items-center justify-center rounded-full bg-slate-200 text-xs text-slate-500">
                        {t.noImage}
                      </div>
                    )}

                    <div>
                      <h2 className="text-4xl font-bold">
                        {fullName || t.defaultName}
                      </h2>
                      <p className="mt-2 text-slate-600">
                        {jobTitle || t.defaultJob}
                      </p>
                    </div>
                  </div>

                  <div className="text-sm text-slate-600">
                    <p>{email || t.defaultEmail}</p>
                    <p>{phone || t.defaultPhone}</p>
                    <p>{city || t.defaultCity}</p>
                  </div>
                </div>

                <div className="mt-8 grid gap-8 md:grid-cols-2">
                  <div>
                    <SectionTitle title={t.summary} accent={accent} />
                    <p className="leading-7 text-slate-700">
                      {summary || t.defaultSummary}
                    </p>

                    <SectionTitle title={t.education} accent={accent} />
                    <p className="whitespace-pre-line text-slate-700">
                      {education || t.defaultEducation}
                    </p>
                  </div>

                  <div>
                    <SectionTitle title={t.experience} accent={accent} />
                    <p className="whitespace-pre-line text-slate-700">
                      {experience || t.defaultExperience}
                    </p>

                    <SectionTitle title={t.skills} accent={accent} />
                    {skillsList.length > 0 ? (
                      <ul className="space-y-2 text-slate-700">
                        {skillsList.map((skill, index) => (
                          <li key={index}>• {skill}</li>
                        ))}
                      </ul>
                    ) : (
                      <p className="text-slate-500">{t.defaultSkills}</p>
                    )}
                  </div>
                </div>
              </div>
            )}

            {template === "sidebar" && (
              <div className="grid overflow-hidden rounded-2xl bg-white shadow-2xl md:grid-cols-3">
                <div
                  className="p-8 text-white"
                  style={{ backgroundColor: accent }}
                >
                  <div className="mb-6 flex justify-center">
                    {profileImage ? (
                      <img
                        src={profileImage}
                        alt="Profile"
                        className="h-28 w-28 rounded-full border-4 border-white object-cover"
                      />
                    ) : (
                      <div className="flex h-28 w-28 items-center justify-center rounded-full border-4 border-white/60 bg-white/20 text-sm">
                        {t.noImage}
                      </div>
                    )}
                  </div>

                  <h2 className="text-center text-3xl font-bold">
                    {fullName || t.defaultName}
                  </h2>
                  <p className="mt-2 text-center text-sm">
                    {jobTitle || t.defaultJob}
                  </p>

                  <div className="mt-6 space-y-2 text-sm">
                    <p>{email || t.defaultEmail}</p>
                    <p>{phone || t.defaultPhone}</p>
                    <p>{city || t.defaultCity}</p>
                  </div>

                  <div className="mt-8">
                    <h3 className="mb-3 text-lg font-bold">{t.skills}</h3>
                    {skillsList.length > 0 ? (
                      <ul className="space-y-2 text-sm">
                        {skillsList.map((skill, index) => (
                          <li key={index}>• {skill}</li>
                        ))}
                      </ul>
                    ) : (
                      <p className="text-sm text-white/80">{t.defaultSkills}</p>
                    )}
                  </div>
                </div>

                <div className="p-8 md:col-span-2">
                  <SectionTitle title={t.summary} accent={accent} />
                  <p className="leading-7 text-slate-700">
                    {summary || t.defaultSummary}
                  </p>

                  <SectionTitle title={t.experience} accent={accent} />
                  <p className="whitespace-pre-line leading-7 text-slate-700">
                    {experience || t.defaultExperience}
                  </p>

                  <SectionTitle title={t.education} accent={accent} />
                  <p className="whitespace-pre-line leading-7 text-slate-700">
                    {education || t.defaultEducation}
                  </p>
                </div>
              </div>
            )}

            {template === "dark" && (
              <div className="rounded-2xl bg-slate-900 p-10 text-white shadow-2xl">
                <div className="flex items-start gap-4 border-b border-slate-700 pb-6">
                  {profileImage ? (
                    <img
                      src={profileImage}
                      alt="Profile"
                      className="h-24 w-24 rounded-full border-2 border-white/70 object-cover"
                    />
                  ) : (
                    <div className="flex h-24 w-24 items-center justify-center rounded-full border-2 border-white/40 bg-slate-800 text-sm text-slate-300">
                      {t.noImage}
                    </div>
                  )}

                  <div>
                    <h2 className="text-4xl font-bold">
                      {fullName || t.defaultName}
                    </h2>
                    <p className="mt-2 text-slate-300">
                      {jobTitle || t.defaultJob}
                    </p>
                  </div>
                </div>

                <div className="mt-6 space-y-2 text-sm text-slate-300">
                  <p>{email || t.defaultEmail}</p>
                  <p>{phone || t.defaultPhone}</p>
                  <p>{city || t.defaultCity}</p>
                </div>

                <div className="mt-8">
                  <SectionTitle title={t.summary} accent={accent} />
                  <p className="leading-7 text-slate-200">
                    {summary || t.defaultSummary}
                  </p>
                </div>

                <div className="mt-8">
                  <SectionTitle title={t.skills} accent={accent} />
                  <div className="flex flex-wrap gap-2">
                    {skillsList.length > 0 ? (
                      skillsList.map((skill, index) => (
                        <span
                          key={index}
                          className="rounded-full px-3 py-1 text-sm text-white"
                          style={{ backgroundColor: accent }}
                        >
                          {skill}
                        </span>
                      ))
                    ) : (
                      <p className="text-slate-400">{t.defaultSkills}</p>
                    )}
                  </div>
                </div>

                <div className="mt-8">
                  <SectionTitle title={t.experience} accent={accent} />
                  <p className="whitespace-pre-line leading-7 text-slate-200">
                    {experience || t.defaultExperience}
                  </p>
                </div>

                <div className="mt-8">
                  <SectionTitle title={t.education} accent={accent} />
                  <p className="whitespace-pre-line leading-7 text-slate-200">
                    {education || t.defaultEducation}
                  </p>
                </div>
              </div>
            )}
          </div>
        </section>
      </div>
    </main>
  );
}

function FormField({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className="mb-2 block text-sm font-medium">{label}</label>
      {children}
    </div>
  );
}

function SectionTitle({
  title,
  accent,
}: {
  title: string;
  accent: string;
}) {
  return (
    <h3 className="mb-3 mt-6 text-xl font-bold" style={{ color: accent }}>
      {title}
    </h3>
  );
}

const inputClass =
  "w-full rounded-lg border border-slate-300 bg-white px-3 py-3 text-black placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-400";