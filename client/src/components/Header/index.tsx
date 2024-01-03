import { Separator } from '../ui/separator';
import { HeaderLinks } from './HeaderLinks';
import { HeaderLogo } from './HeaderLogo';
import { HeaderSearch } from './HeaderSearch';

export const Header = () => {
	return (
		<header className="flex h-16 items-center border-b px-6">
			<HeaderLogo />
			<Separator orientation="vertical" className="h-3/5 mx-6" />
			<HeaderLinks />

			<div className="ml-auto">
				<HeaderSearch />
			</div>
		</header>
	);
};
