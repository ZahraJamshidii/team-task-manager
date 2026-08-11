import MemberForm from "../../components/members/MemberForm";
import MemberList from "../../components/members/MemberList";

import PageContainer from "../../components/ui/PageContainer";

function Members() {
  return (
    <PageContainer>

      <h1 className="text-4xl font-bold mb-8">
        Team Members
      </h1>

      <MemberForm />

      <div className="mt-8">
        <MemberList />
      </div>

    </PageContainer>
  );
}

export default Members;