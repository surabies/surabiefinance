import React from "react"
import BreadcrumbComp from "@/components/layout/shared/breadcrumb/BreadcrumbComp"
import BasicTable from "@/components/utilities/basic-table/BasicTable"
import StripedRowTable from "@/components/utilities/striped-row-table/StripedRowTable"
import HoverTable from "@/components/utilities/hover-table/HoverTable"
import CheckboxTable from "@/components/utilities/checkbox-table/CheckboxTable"
import DataTable from "@/components/utilities/data-table/DataTable"
import { EmployeesData } from "@/components/utilities/data"

const BCrumb = [
  {
    to: "/",
    title: "Home",
  },
  {
    title: "Table",
  },
]

function page() {
  return (
    <>
      <BreadcrumbComp title="Table" items={BCrumb} />
      <div className="flex flex-col gap-6">
        <DataTable data={EmployeesData} />
        <BasicTable />
        <StripedRowTable />
        <HoverTable />
        <CheckboxTable />
      </div>
    </>
  )
}

export default page
