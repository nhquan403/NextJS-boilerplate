import IconCorner from './components/IconCorner';
import InformationForm from './components/InformationForm';
import WidgetImage from './components/WidgetImage';
import useLogin from './hooks/useLogin';

const LoginPage = () => {
    useLogin();

    return (
        <div className="w-full min-h-screen grid grid-cols-1 md:grid-cols-2">
            <div className="col-span-1 flex items-center justify-center relative">
                <IconCorner />
                <InformationForm />
            </div>
            <WidgetImage />
        </div>
    );
};

export default LoginPage;
