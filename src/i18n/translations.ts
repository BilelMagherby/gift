export type Language = 'en' | 'ar';

export const translations = {
  en: {
    gift: {
      newYear: 'New Year 2027',
      title: 'A little surprise for someone special...',
      subtitle: 'Made with a little love, just for you.',
      openBtn: 'OPEN YOUR GIFT',
      readLettersBtn: 'Read Your Letters',
    },
    letters: {
      openedOf: (opened: number, total: number) => `${opened} of ${total} Letters Opened`,
      title: 'Little Things I Want You To Know',
      subtitle: 'Tap each envelope to read a note written for you',
      finalHint: "You've opened every note... there is one final letter waiting for you.",
      openFinalBtn: 'Open The Final Letter',
      noteLabel: (num: number) => `Note 0${num}`,
      messages: [
        'Your smile makes even my ordinary days feel special.',
        'I feel happy whenever I talk to you.',
        'You have no idea how beautiful your eyes are.',
        'Talking to you is becoming my favorite part of the day.',
        'You make my world a little brighter without even trying.',
        'I hope 2027 brings you everything your heart wishes for.',
        'Sometimes, the smallest conversations become the most beautiful memories.',
        'I just wanted you to know that you are someone truly special to me.',
      ],
    },
    final: {
      title: 'Happy New Year 2027',
      paragraph1:
        'May this year bring you endless happiness, beautiful moments, and countless reasons to smile.',
      paragraph2:
        "And if there's one thing I wish for this new year, it's to keep making you smile.",
      signature: 'With a little love, just for you.',
      replayBtn: 'Replay Experience',
    },
  },
  ar: {
    gift: {
      newYear: 'عام جديد سعيد ٢٠٢٧',
      title: 'مفاجأة صغيرة لشخص مميز...',
      subtitle: 'صُنعت بقليل من الحب، خصيصاً لكِ.',
      openBtn: 'افتحي هديتك',
      readLettersBtn: 'اقرئي رسائلك',
    },
    letters: {
      openedOf: (opened: number, total: number) => `تم فتح ${opened} من ${total} رسائل`,
      title: 'أشياء صغيرة أريدكِ أن تعرفيها',
      subtitle: 'اضغطي على كل ظرف لقراءة رسالة كُتبت لكِ',
      finalHint: 'لقد فتحتِ كل الرسائل... هناك رسالة أخيرة في انتظاركِ.',
      openFinalBtn: 'افتحي الرسالة الأخيرة',
      noteLabel: (num: number) => `رسالة ٠${num}`,
      messages: [
        'ابتسامتكِ تجعل حتى أيامي العادية تبدو مميزة.',
        'أشعر بالسعادة في كل مرة أتحدث فيها معكِ.',
        'ليس لديكِ أدنى فكرة عن مدى جمال عينيكِ.',
        'الحديث معكِ أصبح الجزء المفضل في يومي.',
        'أنتِ تجعلين عالمي أكثر إشراقاً دون حتى أن تحاولي.',
        'أتمنى أن يجلب لكِ عام ٢٠٢٧ كل ما يتمناه قلبكِ.',
        'أحياناً، تصبح أصغر المحادثات أجمل الذكريات.',
        'أردتُ فقط أن تعرفي أنكِ شخص مميز حقاً بالنسبة لي.',
      ],
    },
    final: {
      title: 'عام جديد سعيد ٢٠٢٧',
      paragraph1:
        'أتمنى أن يجلب لكِ هذا العام سعادة لا تنتهي، ولحظات جميلة، وأسباباً لا تُعد للابتسام.',
      paragraph2:
        'وإن كان هناك شيء واحد أتمناه لهذا العام الجديد، فهو أن أستمر في رسم الابتسامة على وجهكِ.',
      signature: 'بقليل من الحب، خصيصاً لكِ.',
      replayBtn: 'إعادة التجربة',
    },
  },
} as const;
