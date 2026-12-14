// 사이트 이름·설명·카테고리·애드센스 ID 등 전역 설정값

export const SITE_TITLE = '입주노트';
export const SITE_DESCRIPTION =
	'신축 아파트 분양 계약부터 사전점검, 잔금, 이사, 입주 후 관리까지 입주 과정을 순서대로 정리합니다.';

// 문의 페이지·개인정보처리방침에 노출되는 연락처. 비어 있으면 "준비 중"으로 표시된다.
export const CONTACT_EMAIL = 'wihwon@gmail.com';

// 애드센스 승인 신청 시 'ca-pub-XXXXXXXXXXXXXXXX' 입력. 비어 있으면 광고 스크립트를 넣지 않는다.
export const ADSENSE_CLIENT = 'ca-pub-7324598425987974';

export const CATEGORIES = [
	{ slug: 'ipju-guide', name: '신축 아파트 입주 가이드', description: '분양 계약, 중도금, 사전점검, 잔금·세금, 이사, 입주 후 관리' },
] as const;

export type CategorySlug = (typeof CATEGORIES)[number]['slug'];

export function getCategory(slug: CategorySlug) {
	return CATEGORIES.find((c) => c.slug === slug)!;
}
