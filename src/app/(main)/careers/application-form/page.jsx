import JobApplicationForm from "@/Components/ReuseableComponent/JobApplicationForm/JobApplicationForm";
import { fieldsOf } from "@/lib/json";

const ApplicationFormPage = async ({ searchParams }) => {
    const { job: slug } = fieldsOf(await searchParams);
    return <JobApplicationForm slug={slug}/>;
};

export default ApplicationFormPage;
